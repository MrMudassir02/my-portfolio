import Image from "next/image";

const projects = [
  {
    title: "AI Sports Ecommerce",
    desc: "AI-powered sports gear & apparel store with smart size/fit recommendations, dynamic filtering, and seamless checkout.",
    image: "/projects/ai-sports-ecommerce.svg",
    tags: ["Next.js", "AI Recommendations", "Tailwind CSS"],
    github: "https://github.com/MrMudassir02",
  },
  {
    title: "Aura of Shree Jewellery",
    desc: "Luxury jewellery e-commerce storefront showcasing curated gold, diamond, and bridal collections with an elegant UI.",
    image: "/projects/aura-of-shree.svg",
    tags: ["Next.js", "Luxury UI", "E-Commerce"],
    github: "https://github.com/MrMudassir02",
  },
  {
    title: "Prestige Property CRM",
    desc: "Full-stack real estate CRM for managing property listings, client leads, site visits, and deal pipelines.",
    image: "/projects/prestige-property-crm.svg",
    tags: ["Next.js", "CRM Pipeline", "Full-Stack"],
    github: "https://github.com/MrMudassir02",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 fade-in"
      style={{ background: "var(--surface)", color: "var(--text)" }}
    >
      <div className="container-max text-center glass-card">
        <h2 className="text-3xl md:text-4xl text-accent font-semibold mb-14">
          Featured Projects
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_#00ff88] h-72 border border-white/10"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm mb-4 max-w-sm">
                  {project.desc}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-[color:var(--accent)] border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn px-5 py-2 bg-accent text-black font-semibold rounded hover:bg-accentHover transition text-sm"
                  >
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
