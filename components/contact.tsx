"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Linkedin, Phone, Globe } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you'd send this to a backend or email service
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Get in Touch</h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-6">Let's Connect</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'm always interested in hearing about new projects and opportunities. Whether you have a question or just
              want to say hello, feel free to reach out!
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="https://polaiahportfolio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-card transition-colors group"
            >
              <Globe className="text-primary group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-muted-foreground">Website</p>
                <p className="font-medium">polaiahportfolio.com</p>
              </div>
            </a>

            <a
              href="mailto:polupemmasani66@gmail.com"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-card transition-colors group"
            >
              <Mail className="text-primary group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">polupemmasani66@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:9346879873"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-card transition-colors group"
            >
              <Phone className="text-primary group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">9346879873</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/polaiah"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-card transition-colors group"
            >
              <Linkedin className="text-primary group-hover:scale-110 transition-transform" size={24} />
              <div>
                <p className="text-sm text-muted-foreground">LinkedIn</p>
                <p className="font-medium">linkedin.com/in/polaiah</p>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card rounded-xl p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
