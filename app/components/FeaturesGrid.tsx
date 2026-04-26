const features = [
  { icon: "restaurant",       label: "Authentic Cuisine"  },
  { icon: "family_restroom",  label: "Family Friendly"    },
  { icon: "dark_mode",        label: "Late Night Dining"  },
  { icon: "local_parking",    label: "Free Parking"       },
];

export default function FeaturesGrid() {
  return (
    <section className="py-[80px] bg-[#1a1c1c] px-6 md:px-[80px]">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {features.map(({ icon, label }) => (
            <div
              key={label}
              className="bg-[#1e2020] p-8 rounded-sm glass-border hover-border flex flex-col items-center text-center gap-4 group transition-colors duration-300"
            >
              <span
                className="material-symbols-outlined text-4xl text-[#d3c5aa] group-hover:text-[#8B0000] transition-colors duration-300"
                style={{ fontVariationSettings: "'FILL' 0", fontSize: 40 }}
              >
                {icon}
              </span>
              <h3 className="text-body-lg text-[#e2e2e2] font-medium">{label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
