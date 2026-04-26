const footerLinks = [
  { label: "Hours",         href: "#" },
  { label: "Location",      href: "#" },
  { label: "Privacy",       href: "#" },
  { label: "Accessibility", href: "#" },
];

const accessibilityFeatures = [
  { icon: "accessible",   title: "Wheelchair Parking" },
  { icon: "door_front",   title: "Accessible Entrance" },
  { icon: "chair",        title: "Accessible Seating" },
  { icon: "wc",           title: "Accessible Toilet" },
];

export default function Footer() {
  return (
    <>
      {/* Accessibility Badge (desktop only) */}
      <div
        className="fixed bottom-6 left-6 z-40 hidden md:flex gap-3 bg-[#1e2020]/50 backdrop-blur-md p-2 rounded-full glass-border"
        aria-label="Accessibility features"
      >
        {accessibilityFeatures.map(({ icon, title }) => (
          <span
            key={icon}
            className="material-symbols-outlined text-[#d3c5aa]"
            style={{ fontWeight: 300, fontSize: 22 }}
            title={title}
          >
            {icon}
          </span>
        ))}
      </div>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-neutral-950 w-full py-16 border-t border-neutral-900"
      >
        <div className="max-w-7xl mx-auto px-12 pb-8 md:pb-16 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div className="text-lg font-serif-brand text-neutral-200">Sim-ya</div>

          {/* Links */}
          <nav aria-label="Footer navigation" className="flex gap-6 flex-wrap justify-center">
            {footerLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-neutral-600 hover:text-red-700 underline transition-colors text-xs"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-neutral-500 text-center md:text-right">
            © 2024 Sim-ya Korean Restaurant.
            <br className="hidden md:inline" />
            <span className="hidden md:inline"> </span>
            Ancestral tradition, contemporary refinement.
          </p>
        </div>
      </footer>
    </>
  );
}
