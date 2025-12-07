import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import Slider from "../components/slider";
import Projects from "../pages/projects";
import Skills from "../pages/skills"

//bg-[#ffffff44]
const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-container text-center h-100 ml-2 mr-2  p-1">
        <h1
          className="hero-heading mb-5 font-bold text-4xl md:text-[4vw] "
          style={{
            fontFamily: "Funnel Display",
          }}
        >
          Transforming Your Ideas into{" "}
          <span className="text-red-600">Reality</span>
        </h1>
        <p className="hero-description text-sm leading-5 mb-5 sm:mb-[40px] sm:text-lg">
          Passionate about building intuitive and engaging software experiences,
          with expertise in turning ideas into beautifully designed and
          functional products.
        </p>
        <ul className="hero-stats-items flex mb-5 sm:mb-[40px]">
          <li className="text-center w-1/3">
            <h1 className="font-black text-3xl mb-1 sm:text-5xl">+8</h1>
            <p>PROJECTS COMPLETED</p>
          </li>
          <li className="text-center w-1/3">
            <h1 className="font-black text-3xl mb-1 sm:text-5xl">+10</h1>
            <p>CERTIFICATIONS EARNED</p>
          </li>
          <li className="text-center w-1/3">
            <h1 className="font-black text-3xl mb-1 sm:text-5xl">+100</h1>
            <p>CUPS OF COFFEE</p>
          </li>
        </ul>
        <div className="hero-btn-container flex justify-center gap-3 mt-8">
          <Link to="/contact">
            <Button
              className="w-40 bg-[#d0020c]  text-white border-0 hover:bg-red-600 text-md rounded-4xl pt-6 pb-6 font-bold cursor-pointer hover:font-black hover:rounded-2xl"
              variant="outline"
            >
              Lets Talk
            </Button>
          </Link>
          <Link to="/projects">
            <Button
              className="w-40  text-white hover:bg-white hover:text-black text-md font-bold rounded-4xl border-2 pt-6 pb-6 cursor-pointer hover:font-black hover:rounded-2xl"
              variant="outline"
            >
              My Work
            </Button>
          </Link>
        </div>
      </div>
      <div className="hero-slider-container mt-10 mb-10 block">
        <Slider />
      </div>
      <div className="home-projects-container">
        <Projects />
      </div>
      <div className="home-skills-container">
        <Skills />
      </div>
    </div>
  );
};

export default Home;
