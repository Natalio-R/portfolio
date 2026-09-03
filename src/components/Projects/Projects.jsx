import { Project } from "../../hooks/index";
import { Globe, Cloud, Circle, DollarSign} from "react-feather";

const Projects = () => {
  return (
    <section className="section__container" data-aos="fade-up">
      <div className="container__grid">
        <div className="grid__section">
          <h2 className="section__name">/proyectos</h2>
        </div>
        <div className="grid__list row">
            <Project name="La Economía del Scroll" icon={DollarSign} link="https://economia.nataliorabasco.com/" />
            <Project name="El Eco del Silencio" icon={Circle} link="https://eco.nataliorabasco.com/" />
            <Project name="Humarea" icon={Cloud} link="https://humarea.app/" />
            <Project name="Fractal Agency" icon={Globe} link="https://fractalagency.es" />
        </div>
      </div>
    </section>
  );
};

export default Projects;
