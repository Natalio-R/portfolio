import { useEffect } from "react";
import { NavBar, Header, About, Studies, Projects, Works } from "./hooks/index";
import { initSmoothScroll } from "./utils/smoothScroll";

function App() {
  useEffect(() => initSmoothScroll(), []);

  return (
    <div className="App">
      <NavBar />
      <Header />
      <About />
      <Studies />
      <Projects />
      <Works />
    </div>
  );
}

export default App;
