import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-[120px] px-6 md:px-[80px] max-w-[1280px] mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative h-[520px] md:h-[600px] rounded-sm overflow-hidden glass-border">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIQcBIj0s0ySnBJyAy4H9145vjqb9Pl19yTRr2h42gbmEZ_pj0JEO6sHYmfRi7yAAFx9S2s4s2u1kqb7bSuyF7n_Lq3iN3KdyPZESwM8-HjMBRIiZa8VfQ6lUhtfLQQfV5fR036u8KL94Wc5hGCmUx9Ux2gPubsynCzhU-x1XxKtwwpJDrFQU2OS1QRb9KfvwcFKKZYuVwTLu4EMmgnXviykS_Vw2g2AAPLYM3ZWYNfILr3XnreQlQGuWoYfCIHXydPOgTChkURr8"
            alt="Intimate interior of an upscale restaurant with dark charcoal walls, warm amber pendant lighting, and sleek dark wood tables"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0f] to-transparent opacity-60" />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-8">
          <span className="text-label-caps text-[#d3c5aa]">OUR STORY</span>
          <h2 className="text-h2 text-[#e2e2e2]">A Sanctuary of Seoul</h2>
          <p className="text-body-md text-[#c4c7c7] leading-relaxed">
            Sim-ya, meaning &lsquo;midnight&rsquo; in Korean, evokes the
            intimate, sophisticated atmosphere of a high-end late-night Seoul
            eatery. Born from a passion for ancestral culinary traditions, we
            have created a sanctuary in Albany where discerning diners can
            experience the true depth of Korean flavors.
          </p>
          <p className="text-body-md text-[#c4c7c7] leading-relaxed">
            Whether you are seeking a vibrant family gathering around our
            premium BBQ tables or a quiet evening of contemporary refinement,
            our hospitality is designed to offer a warm, unforgettable escape
            from the everyday.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[rgba(211,197,170,0.1)]">
            {[
              { value: "5+", label: "Years of service" },
              { value: "200+", label: "Menu items" },
              { value: "4.8★", label: "Google rating" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-h3 text-[#8B0000]">{value}</span>
                <span className="text-label-caps text-[#8e9192]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
