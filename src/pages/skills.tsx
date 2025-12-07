import React from "react";
// import { Nodejs } from "../components/ui/svgs/nodejs";
import { Expressjs } from "../components/ui/svgs/expressjs";
import { ReactLight } from "../components/ui/svgs/reactLight";
import { Html5 } from "../components/ui/svgs/html5";
// import { CssOld } from "../components/ui/svgs/cssOld";
// import { Tailwindcss } from "../components/ui/svgs/tailwindcss";
import { Sqlite } from "../components/ui/svgs/sqlite";
import { Docker } from "../components/ui/svgs/docker";
import { Git } from "../components/ui/svgs/git";
import { Cloudflare } from "../components/ui/svgs/cloudflare";

const skillsList: {
  name: string;
  info: string;
  logo: React.ReactNode;
}[] = [
  {
    name: "NodeJs + ExpressJs",
    info: "Backend Framework",
    logo: <Expressjs height={50} />,
  },
  {
    name: "ReactJs",
    info: "Frontend Framework",
    logo: <ReactLight height={50} />,
  },
  {
    name: "HTML/CSS/Tailwind",
    info: "Structure & Styling",
    logo: <Html5 height={50} />,
  },
  {
    name: "SQLite",
    info: "Database",
    logo: <Sqlite height={50} />,
  },
  {
    name: "Docker",
    info: "Containerization",
    logo: <Docker height={50} />,
  },
  {
    name: "CloudFlare",
    info: "Cloud Services",
    logo: <Cloudflare height={50} />,
  },
  {
    name: "Git",
    info: "Version Control",
    logo: <Git height={50} />,
  },
];

const Skills = () => {
  return (
    <div className="skills-container mt-10">
      <h1 className="skills-main-heading text-center font-bold text-4xl mb-6">
        Top-Tier Tech for Exceptional{" "}
        <span className="text-red-600">Results</span>
      </h1>
      <ul className="skills-list-container  sm:flex sm:flex-wrap">
        {skillsList.map((eachSkill) => (
          <li className="skills-list bg-[#292828c9]  m-5 sm:m-3 rounded-full flex p-2 pr-6 gap-2 min-w-fit">
            <div className="skill-logo-container flex justify-center items-center bg-[#dbdbdb] rounded-full p-2 w-20 h-20 ">
              {eachSkill.logo}
            </div>
            <div className="skills-text-container min-w-fit">
              <h1 className="skill-logo-name font-bold text-2xl mb-1 text-[#f2f2f2]">
                {eachSkill.name}
              </h1>
              <p className="skill-logo-info font-normal text-sm text-[#dbdbdb]">
                {eachSkill.info}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
