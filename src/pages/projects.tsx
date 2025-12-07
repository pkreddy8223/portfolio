const porjectList = [
  {
    projectLink: "https://github.com/pkreddy8223/Qawl-Server",
    projectImage:
      "https://res.cloudinary.com/dmzp2i2ij/image/upload/v1765114743/Portfoilio/git-1.png",
  },
  {
    projectLink:
      "https://github.com/pkreddy8223/NxtTrends---E-commerce-Website",
    projectImage:
      "https://res.cloudinary.com/dmzp2i2ij/image/upload/v1765114743/Portfoilio/git-2.png",
  },
];

const Projects = () => {
  return (
    <div className="project-main-container m-4">
      <h1 className="skills-main-heading text-center font-bold text-4xl mb-6">
        Recent Projects and <span className="text-red-600">Achievements</span>
      </h1>
      <p className="font-medium mb-2 "># My Projects</p>
      <ul className="projects-list-container flex flex-col gap-4 md:flex-row">
        {porjectList.map((eachProject) => {
          return (
            <li className="project-item rounded-2xl hover:scale-101 transition-all ">
              <a target="_blank" href={eachProject.projectLink} className="">
                <img
                  src={eachProject.projectImage}
                  alt=""
                  className="rounded-2xl"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Projects;
