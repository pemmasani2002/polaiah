export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React.js"],
    },
    {
      category: "Backend",
      skills: ["Python", "Django", "SQL", "REST APIs"],
    },
    {
      category: "Tools & Version Control",
      skills: ["Git", "GitHub", "VS Code"],
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="bg-background rounded-xl p-6 border border-border">
              <h3 className="text-xl font-semibold mb-6 text-primary">{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
