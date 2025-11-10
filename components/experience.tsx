export default function Experience() {
  const experiences = [
    {
      title: "Junior Full Stack Developer",
      company: "Ultrakey IT Solutions Pvt Ltd",
      location: "Hyderabad",
      date: "July 2025 – Present",
      description: [
        "Assisted in developing and maintaining web applications using Python, Django, React.js, and SQL.",
        "Built and integrated REST APIs to connect front and backend systems.",
        "Collaborated with developers and team members to design scalable and user-friendly solutions.",
        "Applied best practices in coding, debugging, and deployment to deliver high-quality software.",
      ],
    },
  ]

  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div key={idx} className="border-l-2 border-primary pl-6 md:pl-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <p className="text-muted-foreground text-sm md:text-base mt-2 md:mt-0">{exp.date}</p>
              </div>
              <p className="text-muted-foreground mb-4">{exp.location}</p>
              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-muted-foreground flex gap-3">
                    <span className="text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
