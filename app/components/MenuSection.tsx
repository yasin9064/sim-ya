import Image from "next/image";

const menuItems = [
  {
    id: "kbbq",
    title: "Premium K-BBQ",
    price: "From $45",
    description:
      "Selection of the finest cuts, marinated in ancestral sauces, prepared table-side for the ultimate sizzle.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuATiTsWcoMn-YlTr0qQ-cTeQNkR-yq0kcOXibnkzRWIdKQOYGDH4KIP0mB1Z0J5lO4INAMcjT1GRLCmr61UTT7fGUEzaFqsNIMIo72jK0qtNfFhKfRIFpLbYgjCkREASBdgmH0y9ij3PUQQjWIHIA6v72oPIO9KOPhTYqy_QI4RHbwvAQhS0GtIA3xDmam43FaB53zTlfoJ2mhIUHvAdbJfFP9Z2RkOItZ1bgyIU3a30xVe7c6qAa-IzrPX_YJDtdGmPpqd8ZXw2FQ",
    alt: "Close up of premium marbled Wagyu beef slices arranged perfectly on a dark ceramic plate",
  },
  {
    id: "bibimbap",
    title: "Signature Bibimbap",
    price: "From $28",
    description:
      "Served in a sizzling hot stone bowl, featuring seasonal vegetables, premium rice, and our house gochujang.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIlZvfTA6qNi4FwQnHlbZdUEzepPyYCtKqH6BeiHijBEprZBqa-zagbFKNH9nAoxGHasx_jyJjl1chwGuirF3GHfsRx_ejNh0lmbdZPXCCVdCoIO3RDlgIQpmq5z10JcShuTUGmKPqXIjCVfCSo0aVYXffUIlT-5Ch5CFuYxV0VGEjPQEli271EYyxoK0PZolrpnMJQyl1QCZDBmj564ALKC2fMCzjP2gBkXe0KQOqoM7U_gpsiM3x78e5pL7oRUQPviks_g5Hs6A",
    alt: "A steaming hot stone bowl of Dolsot Bibimbap with colorful vegetables and a raw egg yolk in center",
  },
  {
    id: "fried-chicken",
    title: "Artisan Fried Chicken",
    price: "From $32",
    description:
      "Double-fried for an exquisite crunch, brushed with our secret blend of soy, garlic, and fiery glazes.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7wC1IwTo7UtLQ0Bo_c4-2gRMq4jejq-4I34lSEIeC_U6J6qO-K5B4ABjCS7Pqxc9Odm6naDKJ3qhCG6EdPi2wqA4FtKbVycRcZWagAJ8tbKoSNJ0ebJ3Nkn95_AOMpKF8ecdXG8m-vzSeRfhosNaM8y6o9LLrQgPeYxyFdB9j_WECsCHYhUIt5JIaRVNBABn3ZMYvi5RyIqpIPDAV1RJosCQDlLCeUACAifHVX_UnIRTGEvYLSvTVTn3bO6tv39IsZfJVS4CqYSE",
    alt: "Crispy golden Korean fried chicken pieces coated in a glossy dark red sweet and spicy glaze",
  },
];

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="py-[120px] px-6 md:px-[80px] max-w-[1280px] mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-label-caps text-[#d3c5aa] mb-4 block">
          CULINARY ARTISTRY
        </span>
        <h2 className="text-h2 text-[#e2e2e2]">Curated Offerings</h2>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {menuItems.map(({ id, title, price, description, image, alt }) => (
          <article
            key={id}
            id={`menu-${id}`}
            className="bg-[#242424] rounded-sm overflow-hidden glass-border hover-border transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(139,0,0,0.15)] flex flex-col group"
          >
            {/* Image */}
            <div className="h-64 overflow-hidden relative">
              <Image
                src={image}
                alt={alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-h3 text-[#e2e2e2]">{title}</h3>
                <span className="text-body-lg text-[#d3c5aa] whitespace-nowrap ml-4">
                  {price}
                </span>
              </div>
              <p className="text-body-md text-[#c4c7c7] flex-grow">{description}</p>
            </div>
          </article>
        ))}
      </div>

      {/* View Full Menu */}
      <div className="mt-16 text-center">
        <a
          href="#"
          id="view-full-menu-btn"
          className="inline-block border-b border-[#8B0000] text-[#e2e2e2] text-label-caps tracking-widest pb-2 hover:text-[#8B0000] transition-colors duration-300"
        >
          VIEW FULL MENU
        </a>
      </div>
    </section>
  );
}
