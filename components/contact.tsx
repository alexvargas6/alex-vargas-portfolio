import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Contacto</h2>
      </div>

      <div className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">
          ¿Tienes un proyecto o necesitas soporte/migraciones? Escríbeme y con gusto revisamos cómo puedo ayudar.
          Disponible para colaboraciones y oportunidades full-time.
        </p>

        <address className="not-italic space-y-4">
          <a
            href="mailto:alxdeosandrock@gmail.com"
            className="group flex items-center gap-3 text-foreground hover:text-accent transition-colors"
            aria-label="Enviar correo a alxdeosandrock@gmail.com"
          >
            <Mail className="h-5 w-5 text-accent" />
            <span className="text-sm">alxdeosandrock@gmail.com</span>
          </a>

          <a
            href="tel:+529995834077"
            className="group flex items-center gap-3 text-foreground hover:text-accent transition-colors"
            aria-label="Llamar al 999 583 4077"
          >
            <Phone className="h-5 w-5 text-accent" />
            <span className="text-sm">999 583 4077</span>
          </a>

          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
            <span className="text-sm">Mérida, Yucatán, México</span>
          </div>
        </address>

        <div className="pt-4">
          <p className="text-sm text-muted-foreground mb-3">Encuéntrame en:</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/alexvargas6/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="GitHub de Manuel Vargas"
              title="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="www.linkedin.com/in/manuel-alejandro-vargas-749047212"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="LinkedIn de Manuel Vargas"
              title="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>

        <footer className="pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Manuel Vargas. Sitio personal.
          </p>
        </footer>
      </div>
    </section>
  )
}
