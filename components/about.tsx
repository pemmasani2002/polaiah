export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">About Me</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            I'm Polaiah Pemmasani, a Full Stack Developer with a passion for building scalable web applications.
            Currently working as a Junior Full Stack Developer at Ultrakey IT Solutions, I leverage my expertise in
            Python, Django, React.js, and SQL to create innovative solutions.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            With a strong foundation in both frontend and backend technologies, I enjoy the full lifecycle of web
            development—from designing intuitive user interfaces to architecting robust backend systems. I'm committed
            to writing clean, maintainable code and following best practices in every project.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Outside of coding, I enjoy staying updated with the latest web development trends and continuously improving
            my skills through certifications and hands-on projects.
          </p>
        </div>
        <div className="bg-card rounded-xl p-8 border border-border">
          <h3 className="text-xl font-semibold mb-6">Quick Facts</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <span className="text-primary font-bold">📍</span>
              <div>
                <p className="font-medium">Location</p>
                <p className="text-muted-foreground">Hyderabad, India</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-primary font-bold">📧</span>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-muted-foreground">polupemmasani66@gmail.com</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-primary font-bold">📱</span>
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-muted-foreground">9346879873</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-primary font-bold">🎓</span>
              <div>
                <p className="font-medium">Education</p>
                <p className="text-muted-foreground">B.Tech CSE (8.4 CGPA)</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
