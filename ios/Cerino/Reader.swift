import WebKit

// The one extra browser. It opens a page, tells what stands there and presses what it is asked to press. It has no way back into Cerino or the phone
@MainActor final class Reader: NSObject, WKNavigationDelegate, WKScriptMessageHandler, WKUIDelegate {
    let web: WKWebView
    var cleared: (() -> Void)?
    private var status = 0
    private var kids: [WKFrameInfo] = []
    private var waiting: CheckedContinuation<Void, Never>?
    private var turn = 0

    override init() {
        let c = WKWebViewConfiguration()
        c.mediaTypesRequiringUserActionForPlayback = .all
        c.applicationNameForUserAgent = "Version/18.0 Mobile/15E148 Safari/604.1 Cerino/1.0"
        web = WKWebView(frame: .zero, configuration: c)
        super.init()
        c.userContentController.addUserScript(WKUserScript(source: "webkit.messageHandlers.kid.postMessage(1)", injectionTime: .atDocumentEnd, forMainFrameOnly: false, in: .defaultClient))
        c.userContentController.add(self, contentWorld: .defaultClient, name: "kid")
        web.navigationDelegate = self
        web.uiDelegate = self
    }

    static func may(_ u: URL) -> Bool { u.scheme == "https" || (u.host == "127.0.0.1" && Home.site.host == "127.0.0.1") }

    func open(_ u: URL) async -> Int {
        kids = []; status = 0; turn += 1
        let me = turn
        web.load(URLRequest(url: u, timeoutInterval: 15))
        await withCheckedContinuation { (k: CheckedContinuation<Void, Never>) in
            waiting?.resume(); waiting = k
            Task { try? await Task.sleep(nanoseconds: 15_000_000_000); if me == self.turn { self.go() } }
        }
        return status
    }
    private func go() { waiting?.resume(); waiting = nil }

    func list() -> [[String: Any]] { [["id": 0, "url": web.url?.absoluteString ?? ""]] + kids.enumerated().map { ["id": $0.offset + 1, "url": $0.element.request.url?.absoluteString ?? ""] } }

    func run(_ fn: String, _ args: [Any], _ frame: Int) async throws -> Any? {
        let f = frame > 0 && frame <= kids.count ? kids[frame - 1] : nil
        // The answer goes through JSON, so only plain values ever cross over
        let t = try await web.callAsyncJavaScript("const v = await (" + fn + ")(...args); return v === undefined ? null : JSON.stringify(v)", arguments: ["args": args], in: f, contentWorld: .defaultClient) as? String
        return try t.map { try JSONSerialization.jsonObject(with: Data($0.utf8), options: .fragmentsAllowed) }
    }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) { if !m.frameInfo.isMainFrame, kids.count < 12 { kids.append(m.frameInfo) } }
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let u = a.request.url else { return .cancel }
        if u.scheme == "about" || u.scheme == "blob" { return .allow }
        guard Self.may(u) || (u.host == "localhost" && Home.site.host == "127.0.0.1") || (u.scheme == "http" && a.targetFrame?.isMainFrame == true) else { return .cancel }
        if a.targetFrame == nil { w.load(a.request); return .cancel }
        return .allow
    }
    func webView(_ w: WKWebView, decidePolicyFor r: WKNavigationResponse) async -> WKNavigationResponsePolicy {
        if r.isForMainFrame { status = (r.response as? HTTPURLResponse)?.statusCode ?? 0 }
        return r.canShowMIMEType ? .allow : .cancel
    }
    func webView(_ w: WKWebView, didStartProvisionalNavigation n: WKNavigation!) { kids = [] }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        go()
        if let u = w.url, !u.path.hasPrefix("/sorry"), !(u.host ?? "").hasPrefix("consent.") { cleared?() }
    }
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { go() }
    func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { go() }
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { go() }
}
