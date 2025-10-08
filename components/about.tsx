export function About() {
  return (
    <section id="about" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Sobre mí</h2>
      </div>

      <div className="space-y-4 leading-relaxed text-muted-foreground">
        <p>
          Desarrollador <span className="font-medium text-foreground">full-stack</span> con énfasis en{" "}
          <span className="font-medium text-foreground">backend</span> y más de{" "}
          <span className="font-medium text-foreground">4 años de experiencia</span>.
          <br className="hidden lg:block" />
          <span className="font-medium text-foreground">
            Modernizo sistemas heredados hacia arquitecturas más eficientes
          </span>{" "}
          (de <span className="font-medium">SOAP/WSDL</span> a <span className="font-medium">REST</span>,
          de monolitos a entornos modulares) y ejecuto la{" "}
          <span className="font-medium text-foreground">migración de aplicaciones heredadas</span> asegurando continuidad operativa.
        </p>

        <p>
          Dominio de <span className="font-medium text-foreground">Laravel</span> y experiencia con
          .NET, Java, React y Vue.js. Trabajo extensivo con{" "}
          <span className="font-medium text-foreground">procedimientos almacenados, triggers y SQL</span>
          para garantizar integridad y rendimiento en <span className="font-medium text-foreground">MySQL</span> y{" "}
          <span className="font-medium text-foreground">SQL Server</span>.
        </p>

        <p>
          Interesado en profundizar en <span className="font-medium text-foreground">infraestructura y DevOps</span>;
          aplico servidores <span className="font-medium text-foreground">Apache, Nginx e IIS</span> y
          prácticas de <span className="font-medium text-foreground">CI/CD</span> en entornos Linux y Windows.
        </p>
      </div>
    </section>
  );
}
