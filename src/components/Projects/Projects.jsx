import { Project } from "../../hooks/index";

const projects = [
  {
    name: "La Economía del Scroll",
    description: "Cuánta vida te está quitando la pantalla.",
    stack: ["React", "Vercel", "Framer Motion"],
    role: "Frontend · UX/UI",
    link: "https://economia.nataliorabasco.com/",
  },
  {
    name: "El Eco del Silencio",
    description: "Un cielo de pensamientos que nadie pudo decir.",
    stack: ["React", "Vercel", "Three.js"],
    role: "Full-stack",
    link: "https://eco.nataliorabasco.com/",
  },
  // {
  //   name: "Humarea",
  //   description: "La comunidad del mundo cachimbero.",
  //   stack: ["React", "Vercel", "Cloudflare"],
  //   role: "Full-stack",
  //   link: "https://humarea.app/",
  // },
  // {
  //   name: "Fractal Agency",
  //   description: "Agencia de diseño web y marketing digital.",
  //   stack: ["WordPress", "Frontend"],
  //   role: "Full-stack",
  //   link: "https://fractalagency.es",
  // },
];

const Projects = () => {
  return (
    <section className="section__container" data-aos="fade-up">
      <div className="container__grid">
        <div className="grid__section">
          <h2 className="section__name">/proyectos</h2>
        </div>
        <div className="grid__list row">
          {projects.map((project) => (
            <Project key={project.name} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
