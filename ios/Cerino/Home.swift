import AuthenticationServices
import CryptoKit
import SafariServices
import UIKit
import UserNotifications
import WebKit

final class Home: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandlerWithReply, ASWebAuthenticationPresentationContextProviding, UNUserNotificationCenterDelegate {
    static var site = URL(string: ProcessInfo.processInfo.environment["CERINO_SITE"] ?? "https://cerino.madsreuther99.workers.dev/")!
    private(set) var web: WKWebView!
    let reader = Reader()
    private var login: ASWebAuthenticationSession?
    private var keep = UIBackgroundTaskIdentifier.invalid
    private let work = Work()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Ground")
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        c.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "cerino")
        web = WKWebView(frame: view.bounds, configuration: c)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = false
        // The reader lies behind Cerino at full size, so pages build themselves as they would for a guest
        reader.web.frame = view.bounds
        reader.web.autoresizingMask = web.autoresizingMask
        view.addSubview(reader.web)
        view.addSubview(web)
        UNUserNotificationCenter.current().delegate = self
        web.load(URLRequest(url: Self.site))
    }

    // Only Cerino's own page may ask for anything here
    static func own(_ f: WKFrameInfo) -> Bool { f.isMainFrame && f.securityOrigin.host == site.host && f.securityOrigin.protocol == site.scheme }

    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage, replyHandler done: @escaping (Any?, String?) -> Void) {
        guard Self.own(m.frameInfo), let b = m.body as? [String: Any], let op = b["op"] as? String else { return done(nil, "Not allowed") }
        Task { @MainActor in
            switch op {
            case "open":
                guard let s = b["url"] as? String, let url = URL(string: s), Reader.may(url) else { return done(nil, "Not a page") }
                done(await reader.open(url), nil)
            case "frames": done(reader.list(), nil)
            case "run":
                do { done(try await reader.run(b["fn"] as? String ?? "", b["args"] as? [Any] ?? [], b["frame"] as? Int ?? 0) ?? NSNull(), nil) } catch { done(nil, error.localizedDescription) }
            case "show": show(); done(true, nil)
            case "begin": begin(b["n"] as? Int ?? 1, b["title"] as? String ?? "Cerino is looking"); done(true, nil)
            case "step": work.step(b["d"] as? Int ?? 0, b["text"] as? String ?? ""); done(true, nil)
            case "end": end(); done(true, nil)
            case "notify": done((try? await UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge])) ?? false, nil)
            case "tell":
                let n = UNMutableNotificationContent()
                n.title = b["title"] as? String ?? "Cerino"; n.body = b["body"] as? String ?? ""; n.sound = .default
                try? await UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: UUID().uuidString, content: n, trigger: nil))
                done(true, nil)
            default: done(nil, "Unknown")
            }
        }
    }

    // Lets the work go on for as long as iOS allows when you leave the app
    private func begin(_ n: Int, _ title: String) {
        work.begin(n, title)
        if keep == .invalid { keep = UIApplication.shared.beginBackgroundTask { [weak self] in self?.rest() } }
    }
    private func rest() { if keep != .invalid { UIApplication.shared.endBackgroundTask(keep); keep = .invalid } }
    private func end() { work.end(); rest() }

    // A page wants to know if somebody is there. It comes forward, and only the person answers it
    private func show() {
        guard presentedViewController == nil else { return }
        let c = UIViewController()
        c.title = "Are you there?"
        c.view.backgroundColor = view.backgroundColor
        reader.web.removeFromSuperview()
        reader.web.frame = c.view.bounds
        c.view.addSubview(reader.web)
        c.navigationItem.rightBarButtonItem = UIBarButtonItem(systemItem: .done, primaryAction: UIAction { [weak c] _ in c?.dismiss(animated: true) })
        let n = UINavigationController(rootViewController: c)
        n.presentationController?.delegate = self
        present(n, animated: true)
        reader.cleared = { [weak self] in self?.dismiss(animated: true) { self?.back() } }
    }
    private func back() {
        reader.cleared = nil
        reader.web.removeFromSuperview()
        reader.web.frame = view.bounds
        view.insertSubview(reader.web, at: 0)
    }
    override func viewDidAppear(_ a: Bool) { super.viewDidAppear(a); if reader.web.superview !== view { back() } }

    // Google wants its login in the phone's own browser, never inside an app
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let u = a.request.url, a.targetFrame?.isMainFrame != false else { return .allow }
        if u.host == Self.site.host {
            if u.path == "/api/google/start" { if !(u.query ?? "").contains("quiet") { start(u) }; return .cancel }
            return a.targetFrame == nil ? .cancel : .allow
        }
        if u.scheme == "about" || u.scheme == "blob" || u.scheme == "data" { return .allow }
        out(u)
        return .cancel
    }
    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? { if let u = a.request.url { out(u) }; return nil }
    private func out(_ u: URL) {
        if u.scheme == "https" || u.scheme == "http" { (presentedViewController ?? self).present(SFSafariViewController(url: u), animated: true) } else if ["tel", "mailto", "maps", "sms"].contains(u.scheme ?? "") { UIApplication.shared.open(u) }
    }
    private func start(_ u: URL) {
        let v = Self.b64(Data((0..<48).map { _ in UInt8.random(in: 0...255) })), h = Self.b64(Data(SHA256.hash(data: Data(v.utf8))))
        guard var c = URLComponents(url: u, resolvingAgainstBaseURL: false) else { return }
        c.queryItems = (c.queryItems ?? []) + [URLQueryItem(name: "app", value: h)]
        login = ASWebAuthenticationSession(url: c.url!, callbackURLScheme: "cerino") { [weak self] back, _ in
            guard let self, let back, let q = URLComponents(url: back, resolvingAgainstBaseURL: false)?.queryItems else { return }
            let g = { (n: String) in q.first { $0.name == n }?.value ?? "" }
            var r = URLComponents(url: Self.site, resolvingAgainstBaseURL: false)!
            r.path = "/api/google/redeem"
            r.queryItems = [URLQueryItem(name: "c", value: g("c")), URLQueryItem(name: "v", value: v), URLQueryItem(name: "to", value: g("to"))]
            var x = URLRequest(url: r.url!)
            x.setValue("1", forHTTPHeaderField: "x-cerino-app")
            self.web.load(x)
        }
        login?.presentationContextProvider = self
        login?.start()
    }
    static func b64(_ d: Data) -> String { d.base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: "=", with: "") }
    func presentationAnchor(for s: ASWebAuthenticationSession) -> ASPresentationAnchor { view.window ?? ASPresentationAnchor() }

    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage t: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: t, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in done(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done(true) })
        present(a, animated: true)
    }
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { w.reload() }
    func userNotificationCenter(_ c: UNUserNotificationCenter, willPresent n: UNNotification) async -> UNNotificationPresentationOptions { [.banner, .sound] }
}

extension Home: UIAdaptivePresentationControllerDelegate {
    func presentationControllerDidDismiss(_ p: UIPresentationController) { back() }
}
