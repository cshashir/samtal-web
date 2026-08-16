// Server component — no "use client" needed
import SamtalLogo from "./SamtalLogo";

export default function SiteFooter() {
  return (
    <footer className="py-12 px-6 bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SamtalLogo className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold">Samtal</span>
          </div>
          <p className="text-blue-200 text-sm">
            © 2026 Samtal. Building better digital families.
          </p>
        </div>
      </div>
    </footer>
  );
}
