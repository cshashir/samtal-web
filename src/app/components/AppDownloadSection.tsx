// Server component — no "use client" needed
import Image from "next/image";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.samtal.parentapp&hl=en_IN";

export default function AppDownloadSection() {
  return (
    <section id="get-the-app" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Get the App
          </h2>
          <p className="text-xl text-gray-600">
            Samtal is available on Android. Download it now and start having
            better conversations about screens.
          </p>
        </div>

        {/* Card — Uber-inspired layout */}
        <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-100 shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-0">

            {/* Left: QR code panel */}
            <div className="flex flex-col items-center justify-center gap-4 px-10 py-10 md:border-r border-blue-100 w-full md:w-auto">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                <Image
                  src="/blog/qr-playstore.webp"
                  alt="Scan to download Samtal on Google Play"
                  width={160}
                  height={160}
                  className="rounded-2xl shadow-md"
                />
              </a>
              <p className="text-sm text-teal-700 font-semibold tracking-wide">
                Scan to download
              </p>
            </div>

            {/* Right: text + badge */}
            <div className="flex flex-col items-center md:items-start gap-6 px-10 py-10">
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">
                  Download Samtal
                </h3>
                <p className="text-gray-600 leading-relaxed max-w-sm">
                  Join parents who are shifting from screen-time limits to
                  real conversations — powered by research-backed AI coaching.
                </p>
              </div>

              {/* Google Play badge */}
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-blue-900 hover:bg-blue-800 text-white rounded-2xl shadow-md hover:shadow-xl transition-all font-medium"
              >
                {/* Play Store icon */}
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.18 1.26C2.78 1.49 2.5 1.93 2.5 2.5v19c0 .57.28 1.01.68 1.24l.1.06 10.64-10.64v-.25L3.28 1.2l-.1.06z" fill="#EA4335"/>
                  <path d="M17.46 15.21l-3.54-3.55v-.25l3.55-3.54.08.05 4.2 2.38c1.2.68 1.2 1.79 0 2.47l-4.2 2.38-.09.06z" fill="#FBBC04"/>
                  <path d="M17.55 15.15L13.92 11.5 3.18 22.24c.4.42.95.48 1.6.13l12.77-7.22" fill="#34A853"/>
                  <path d="M17.55 7.85L4.78.63C4.13.28 3.58.34 3.18.76L13.92 11.5l3.63-3.65z" fill="#4285F4"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs text-blue-200 font-normal leading-none mb-0.5">GET IT ON</div>
                  <div className="text-base font-bold leading-none">Google Play</div>
                </div>
                <svg
                  className="w-4 h-4 ml-1 text-blue-300 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>

              <p className="text-xs text-gray-400">
                Free to download &middot; Android 8.0+
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
