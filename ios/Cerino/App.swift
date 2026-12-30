import SwiftUI

// Cerino on the phone. The app shows Cerino and lends it one extra browser, which opens booking pages one at a time while you do something else.
@main struct CerinoApp: App {
    var body: some Scene { WindowGroup { Screen().ignoresSafeArea().background(Color("Ground")).preferredColorScheme(.dark) } }
}

struct Screen: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> Home { Home() }
    func updateUIViewController(_ c: Home, context: Context) {}
}
