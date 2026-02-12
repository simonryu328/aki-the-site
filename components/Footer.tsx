"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-cream/10 py-12 px-6 sm:px-8 lg:px-12 paper-texture bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-xl font-bold text-cream">
            Aki
          </div>
          
          <nav className="flex gap-6 text-sm text-cream-muted font-sans">
            <a href="#features" className="hover:text-cream transition-colors">
              Features
            </a>
            <a href="#story" className="hover:text-cream transition-colors">
              Story
            </a>
            <a href="#" className="hover:text-cream transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-cream transition-colors">
              Terms
            </a>
          </nav>
          
          <p className="text-sm text-cream-muted font-sans">
            © 2026 Aki. Built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
