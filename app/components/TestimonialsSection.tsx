const reviews = [
  {
    id: "sarah",
    stars: 5,
    halfStar: false,
    quote:
      "Absolutely phenomenal experience. The quality of the Wagyu beef is unmatched in Auckland, and the staff made our anniversary truly special with their attentive table-side service.",
    initial: "S",
    name: "Sarah Jenkins",
    role: "Local Guide",
  },
  {
    id: "david",
    stars: 5,
    halfStar: false,
    quote:
      "The ambiance is perfectly dark and moody, just like the upscale spots in Seoul. The signature bibimbap was bursting with flavor. A must-visit for genuine Korean cuisine.",
    initial: "D",
    name: "David Chen",
    role: "Food Enthusiast",
  },
  {
    id: "emma",
    stars: 4,
    halfStar: true,
    quote:
      "From the moment we walked in, the hospitality was top-tier. The artisan fried chicken was perfectly crispy, and the side dishes kept coming. We'll definitely be back with friends.",
    initial: "E",
    name: "Emma Thompson",
    role: "Frequent Diner",
  },
];

function StarRating({ stars, halfStar }: { stars: number; halfStar: boolean }) {
  return (
    <div className="flex gap-1 text-[#8B0000] mb-6" aria-label={`${stars}${halfStar ? ".5" : ""} out of 5 stars`}>
      {Array.from({ length: stars }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1", fontSize: 20 }}
        >
          star
        </span>
      ))}
      {halfStar && (
        <span
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1", fontSize: 20 }}
        >
          star_half
        </span>
      )}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="experience"
      className="py-[120px] bg-[#1a1c1c] px-6 md:px-[80px]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-label-caps text-[#d3c5aa] mb-4 block">
            GUEST STORIES
          </span>
          <h2 className="text-h2 text-[#e2e2e2]">Words from Our Guests</h2>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map(({ id, stars, halfStar, quote, initial, name, role }) => (
            <div
              key={id}
              id={`review-${id}`}
              className="bg-[#1e2020] p-8 rounded-sm glass-border ambient-shadow hover-border transition-colors duration-300"
            >
              <StarRating stars={stars} halfStar={halfStar} />

              <blockquote className="text-body-md text-[#c4c7c7] mb-8 italic leading-relaxed">
                &ldquo;{quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-[#333535] flex items-center justify-center text-[#e2e2e2] font-serif-brand text-xl flex-shrink-0">
                  {initial}
                </div>
                <div>
                  <h4 className="text-body-lg text-[#e2e2e2] font-medium leading-tight">
                    {name}
                  </h4>
                  <span className="text-[10px] uppercase tracking-widest text-[#c4c7c7]">
                    {role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
