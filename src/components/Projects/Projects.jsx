import { Project } from "../../hooks/index";
import { Globe, Cloud, Wifi} from "react-feather";

const Projects = () => {
  return (
    <section className="section__container" data-aos="fade-up">
      <div className="container__grid">
        <div className="grid__section">
          <h2 className="section__name">/proyectos</h2>
        </div>
        <div className="grid__list row">
            <Project name="Fractal Agency" icon={Globe} link="https://fractalagency.es" />
            <Project name="Humarea" icon={Cloud} link="https://humarea.app/" />
            <Project name="Syntel Network" icon={Wifi} link="https://syntel.es/" />
        </div>
      </div>
    </section>
  );
};

export default Projects;
