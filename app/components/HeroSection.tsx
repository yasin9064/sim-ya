import Image from "next/image";

export default function HeroSection() {
  return (
    <header
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 bg-[#121414]">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBezmsg8tsdbvRKb_F3XXTTem8MCW1FAzokHdW1p0wLRkf5hew6gHxUE3YkkzU-a-fXBa1-Lp8CHvf5e42ufkERj5cG3anvzxyj9bJVTYzxSISvN0am3ktfXQXs4P7PG7B7VKUfCOCDVS32_wrNtLWpmqqpE34qkJkNyHHmHsY2XaOaaSKtSuq2CKSSQDEVGzvemNHUBtPuOhc_V4wkuRnUHvXeLQYbYFm2w1kymFMK20d_kEQsCknS15-ENWSIEv1Yvng3hnSVd2s"
          alt="Dark, moody overhead shot of premium Korean BBQ meats sizzling on a grill surrounded by elegant side dishes"
          fill
          priority
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 vignette" />
        {/* Gradient fade to bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#121414]/80" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center gap-8 mt-20 md:mt-0">
        {/* Eyebrow label */}
        <span className="text-label-caps text-[#d3c5aa] tracking-[0.25em] animate-pulse-slow">
          Albany, Auckland · Est. 2019
        </span>

        <h1 className="text-h1 text-[#e2e2e2] drop-shadow-lg">
          Authentic Korean Flavours in Auckland
        </h1>

        <p className="text-body-lg text-[#c4c7c7] max-w-2xl text-center">
          Experience premium Korean dining, BBQ, drinks, and warm hospitality
          at Sim-ya Korean Restaurant.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-4">
          <a
            href="#reserve"
            id="hero-reserve-btn"
            className="px-8 py-4 bg-[#8B0000] text-white text-label-caps tracking-widest hover:bg-[#920703] active:scale-95 transition-all duration-300 shadow-[0_8px_24px_rgba(139,0,0,0.4)]"
          >
            RESERVE A TABLE
          </a>
          <a
            href="#menu"
            id="hero-menu-btn"
            className="px-8 py-4 bg-transparent border border-[#d3c5aa] text-[#e2e2e2] text-label-caps tracking-widest hover:bg-white/5 active:scale-95 transition-all duration-300"
          >
            ORDER TAKEAWAY
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#c4c7c7]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#d3c5aa] to-transparent" />
        </div>
      </div>
    </header>
  );
}
