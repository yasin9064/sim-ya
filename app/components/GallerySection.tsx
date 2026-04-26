import Image from "next/image";

const galleryImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHsgzK-Fa44esPLNGnPXMsr16kSkYE4H9hwYtv0widOX0xqN-YdfVkrmYfIzR7nxqIC8DeHwfLM-pxVe5X_PVzt-pUhIe2wuMzfxoYjH2TU8Egs0t_AEf5uUIcD6mQFrbXygA_h8W9BHXisAVFzcllpR1XuPQmEhGWsQpizuJVS4vLRn7Fk7L6ANN1yn4w0JCuIPExS9hRDZxg5C7YQJ4hpr82nctXN5r4phT-N31m9xMsh_CxnUqxNM8Yn3cuPYFAocMRQBlTpIg",
    alt: "Restaurant Interior",
    span: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdptE8-V7kBDX4lEL01TsnzNdq_8ZM8vcIxzGTtLDialOCiSE-HmOdBcLIWz-bhhK-oclnks72du-dljddJH88BxnFm2SGPfmFILgoFHFI0gw1ieeB8nt0G_h97H78g-MNekJEOliOJsV485AilPK8cOA3G0K-0cN-DTFRckAn-xlM-gABuv7GxKC93x2PuAk1fUOhpfQjMLx8eCDAYC28ir0qEfkgDU2CnzsDzzFaWrQ6KsmyyuiPCjJQyPQesF1P0LOhrI3WjpU",
    alt: "Korean BBQ Setup",
    span: "lg:col-span-2",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpvYhZQiH93zEWKJnz_TVd3zBpHsMbZajtMLhl2Ams2ZfzH2Ur78m-lj7rSBbLm0ab8f3MBIuUI2D96RuYSXInLY6JwRUQtmzimG6dmRCojqbnBGP8Hcz7OEa7pfpPNfn7rE5PeNdLB41AcZoszcuyL2t9H2Nqw_Su7pPvqOYniX5wUlOZHvEFYFcaV3FBH0wk3N6u0q5g6EB_5lxz43Rqird9-PoJP1ErbD_PkVXx5BfyLHtOvSGsm-VcdV-7VwXeJV-2bXDzUG0",
    alt: "Plated Dish",
    span: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEMGbs3L3o0bagmz_u9fP0r4pCkj5xrMJHpckZmaK-6yNg8qMFr1QmNzO_urZ8XPjehGt5l5Uv91O1HAjuDh5sCqJBVBn9ltvEZriVONjbxnzWCpe-ylKMKV_WkJguF1cSEM6pHE3hrVTjk03sCYu6KmimQjsn252Gbo6gWvayO45kH6P7FYKi4hydkTnXZCagVesa1nKDBJFdXD--hEq9dblN9815dCnYuzUzWs_OjjTbYXxkrkvwpbIOVa72Sah8dy8OaCkECqc",
    alt: "Sizzling Meat",
    span: "lg:col-span-2",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0Hj9vC7Ff2AjEv0lMsnDOzZpGpt-4vbqcnfxrEdgthWB63FaFgquBXnY4WyOsbFKZz8jDZ2ziaCqavkSwOA9t8JaIwdko_0-UxSSmUvL3qqQvFKJp2xWzzssA8xVu2Z7mJTcnZ3DmYubfvdR2NeN3n6cKbVri2THcwFr471ZDt4skdlwYSsBJHpH2FcI9Q1ZMjSN8TT86qbY-OoBHYbmgUAe-XpGMQJAxWT-Iwy6y9yXBPMKUPsLY-b8cjSlrPfzaIiePcodKjP4",
    alt: "Cocktails",
    span: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuARgpLtt4budYKv3nPDPm3nL-vjeOse7d9lfVgBEe8Qqgk1STPCjpBmTR5qOH-9IqX4xxMQk2GmuANPsXxELoNhFi22P4eU_0aevDirfbHWsTs6rIfijSfOegO82ms7nmOwlKEqcGbU6J1RTOQI7x0imrXrJ4HYta2TuJOm8-4y_cjTeQ8Fuc-C9groBuqjxg_qEoR3GeYAVYsaW3l4x0gfZQQEer0W92XXhJV5X53LMtP5qdU2K3piXLdNCA5HTIsi53Y7BEZ-QgE",
    alt: "Side Dishes",
    span: "",
  },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-[120px] bg-[#121414] px-6 md:px-[80px]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-label-caps text-[#d3c5aa] mb-4 block">
            VISUAL EXPERIENCE
          </span>
          <h2 className="text-h2 text-[#e2e2e2]">A Sanctuary of Seoul</h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map(({ src, alt, span }, i) => (
            <div
              key={i}
              className={`relative h-64 md:h-80 rounded-sm overflow-hidden glass-border group ${span}`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes={
                  span === "lg:col-span-2"
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 100vw, 25vw"
                }
              />
              {/* Hover caption overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-label-caps text-white tracking-widest">
                  {alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
