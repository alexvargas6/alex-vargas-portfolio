export function About() {
  return (
    <section id="about" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Sobre mí</h2>
      </div>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          Desarrollador de software con más de{" "}
          <span className="text-foreground font-medium">4 años de experiencia</span> en el desarrollo y
          mantenimiento de aplicaciones web. Especializado en{" "}
          <span className="text-foreground font-medium">backend y fullstack</span>, con gran dominio de{" "}
          <span className="text-foreground font-medium">Laravel</span> y experiencia trabajando también con
          .NET, Java, React y Vue.js.
        </p>
        <p>
          Tengo experiencia construyendo plataformas desde cero, así como migrando{" "}
          <span className="text-accent font-medium">sistemas heredados</span> a arquitecturas más modernas
          (de SOAP/WSDL a servicios REST, de aplicaciones monolíticas a entornos modulares).
          También he trabajado extensivamente con{" "}
          <span className="text-foreground font-medium">procedimientos almacenados, triggers y consultas SQL</span>,
          asegurando integridad y rendimiento en bases de datos MySQL y SQL Server.
        </p>
        <p>
          Me interesa seguir fortaleciendo mis habilidades en infraestructura y DevOps,
          donde actualmente aplico lo aprendido en{" "}
          <span className="text-foreground font-medium">servidores Apache, Nginx e IIS</span>,
          así como en procesos básicos de CI/CD en entornos Linux y Windows.
        </p>
      </div>
    </section>
  )
}
