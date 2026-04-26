export default function FloatingActions() {
  return (
    <div className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-40 flex flex-col gap-4">
      {/* Call */}
      <a
        href="tel:+64278885780"
        aria-label="Call Now"
        className="w-14 h-14 bg-[#8B0000] rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(139,0,0,0.4)] hover:scale-110 transition-transform duration-200"
      >
        <span
          className="material-symbols-outlined text-2xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          call
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/64278885780"
        aria-label="WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-200"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.658.85 5.122 2.302 7.151L.744 23.957l4.908-1.528A11.966 11.966 0 0012.031 24c6.645 0 12.03-5.385 12.03-12.031C24.062 5.385 18.677 0 12.031 0zm.006 22.012c-2.247 0-4.385-.572-6.287-1.638l-.45-.268-3.666 1.14.981-3.576-.293-.466A10.026 10.026 0 011.996 12.03c0-5.541 4.51-10.05 10.04-10.05 5.54 0 10.05 4.51 10.05 10.05s-4.51 10.05-10.05 10.05zm5.513-7.531c-.302-.151-1.785-.881-2.062-.981-.277-.101-.478-.151-.68.151-.202.302-.781.981-.958 1.183-.176.202-.353.227-.655.076-2.001-.986-3.411-2.063-4.444-3.52-.151-.212.015-.316.166-.466.136-.136.302-.353.453-.529.151-.176.202-.302.302-.504.101-.202.05-.378-.025-.529-.076-.151-.68-1.638-.932-2.242-.243-.586-.492-.507-.68-.517-.176-.01-.378-.01-.58-.01-.202 0-.529.076-.806.378-.277.302-1.058 1.033-1.058 2.519 0 1.486 1.083 2.922 1.234 3.123.151.202 2.128 3.25 5.155 4.556 2.014.869 2.87.945 3.963.794.756-.104 2.18-.89 2.486-1.751.306-.861.306-1.597.214-1.751-.09-.155-.339-.245-.641-.397z" />
        </svg>
      </a>
    </div>
  );
}
