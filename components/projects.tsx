export default function Projects() {
  const projects = [
    {
      title: "Online Shopping Frontend",
      description:
        "A full-featured e-commerce platform built with React.js featuring product listings, advanced search & filter capabilities, shopping cart management, and seamless checkout experience.",
      tech: ["React.js", "JavaScript", "REST APIs", "Bootstrap"],
      highlights: [
        "Product listings with dynamic data",
        "Advanced search and filter functionality",
        "Shopping cart with persistence",
        "User authentication integration",
        "Responsive UI design",
      ],
    },
    {
      title: "E-Commerce Backend API",
      description:
        "A robust backend system built with Django providing comprehensive APIs for e-commerce operations including user management, product catalog, order processing, and payment handling.",
      tech: ["Django", "Python", "SQL", "REST API"],
      highlights: [
        "User authentication and authorization",
        "Product and order management (CRUD)",
        "Shopping cart logic implementation",
        "Role-based access control",
        "Data validation and security",
      ],
    },
  ]

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-colors">
            <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

            <div className="mb-6">
              <p className="text-sm font-medium text-foreground mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-3">Key Features</p>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="text-muted-foreground text-sm flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
