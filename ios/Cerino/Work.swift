import BackgroundTasks
import Foundation

// On iOS 26 and later, work that you start yourself may go on after you leave the app, with its progress on the lock screen
final class Work {
    static let id = "app.cerino.ios.look"
    private var stop: (() -> Void)?
    private var set: ((Int, String) -> Void)?
    private static var ready = false

    func begin(_ n: Int, _ title: String) {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) {
            if !Self.ready {
                Self.ready = BGTaskScheduler.shared.register(forTaskWithIdentifier: Self.id, using: .main) { [weak self] t in
                    guard let t = t as? BGContinuedProcessingTask else { return }
                    t.progress.totalUnitCount = Int64(max(1, self?.total ?? 1))
                    var over = false
                    let finish = { (ok: Bool) in if !over { over = true; t.setTaskCompleted(success: ok) } }
                    t.expirationHandler = { finish(false) }
                    self?.set = { d, s in t.progress.completedUnitCount = Int64(d); t.updateTitle(t.title, subtitle: s) }
                    self?.stop = { finish(true) }
                }
            }
            total = n
            let r = BGContinuedProcessingTaskRequest(identifier: Self.id, title: title, subtitle: "One place at a time")
            r.strategy = .queue
            try? BGTaskScheduler.shared.submit(r)
        }
        #endif
    }
    private var total = 1
    func step(_ d: Int, _ s: String) { set?(d, s) }
    func end() { stop?(); stop = nil; set = nil }
}
