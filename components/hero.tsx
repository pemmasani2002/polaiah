export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Full Stack Developer</h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Building scalable web applications with Python, Django, React.js, and modern web technologies. Passionate
            about crafting elegant solutions to complex problems.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              Get in Touch
            </a>
            <a
              href="https://www.linkedin.com/in/polaiah"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
            >
              View LinkedIn
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
            <div className="text-8xl md:text-9xl font-bold text-primary/10">&lt;/&gt;</div>
          </div>
        </div>
      </div>
    </section>
  )
}
