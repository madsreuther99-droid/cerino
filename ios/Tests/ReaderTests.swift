import XCTest
import WebKit
@testable import Cerino

// Cerino's page asks, the reader opens the booking pages and the answers come back, all inside the app
final class ReaderTests: XCTestCase {
    @MainActor func testPhoneReadsBookingPages() async throws {
        Home.site = URL(string: "http://127.0.0.1:8899/shell")!
        let h = Home()
        let w = UIWindow(frame: CGRect(x: 0, y: 0, width: 390, height: 844))
        w.rootViewController = h; w.makeKeyAndVisible()
        var got = ""
        for _ in 0..<180 {
            try await Task.sleep(nanoseconds: 1_000_000_000)
            got = (try? await h.web.evaluateJavaScript("window.OUT || ''") as? String) ?? ""
            if !got.isEmpty { break }
        }
        print("GOT", got)
        let j = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(got.utf8)) as? [String: Any])
        for (k, v) in ["FREE": "19:30,19:45", "FULL": "", "LATER": "21:00", "book": "18:30,20:00", "many": "18:30,20:00", "kid": "18:30,20:00"] { XCTAssertEqual(j[k] as? String, v, k) }
        XCTAssertEqual(j["file"] as? String, "refused")
    }
}
