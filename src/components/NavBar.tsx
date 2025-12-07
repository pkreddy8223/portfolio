import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { House, Presentation, Newspaper, Swords, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavItem = {
  id: number;
  title: string;
  icon: LucideIcon;
  path: string;
};

const navItems: NavItem[] = [
  {
    id: 1,
    title: "Home",
    icon: House,
    path: "/",
  },
  {
    id: 2,
    title: "Projects",
    icon: Presentation,
    path: "/projects",
  },
  {
    id: 3,
    title: "Blogs",
    icon: Newspaper,
    path: "/blogs",
  },
  {
    id: 4,
    title: "Skills",
    icon: Swords,
    path: "/skills",
  },
  {
    id: 5,
    title: "Contact Me",
    icon: Mail,
    path: "/contact",
  },
];

const customTagLineKeyFrames = `
@keyframes tagline {
  from { opacity: 0 }
  to { opacity: 1 }
}
`;

const NavBar = () => {
  const [isHovering, setIsHovering] = useState<Record<string, boolean>>({});

  const location = useLocation();
  const handleMouseEnter = (title: string) => {
    setIsHovering((prev) => ({ ...prev, [title]: true }));
  };

  const handleMouseLeave = (title: string) => {
    setIsHovering((prev) => ({ ...prev, [title]: false }));
  };
  return (
    <>
      <style>{customTagLineKeyFrames}</style>
      <div
        className="nav-container rounded-full p-4 flex justify-between m-2 mb-10 backdrop-filter backdrop-blur-lg bg-opacity-30 max-w-lg ml-auto mr-auto h-20 min-w-sm sticky top-2 z-100 sm:static"
        style={{
          background: "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          border: "1px solid rgba(255, 255, 255, 0.025)",
          boxShadow:
            "0 1px 60px 2px rgba(255, 255, 255, 0.14), " +
            "inset 0 1px 0 rgba(255, 255, 255, 0.1), " +
            "inset 0 -1px 0 rgba(255, 255, 255, 0.1), " +
            "inset 0 0 10px 1px rgba(255, 255, 255, 0.12)",
          zIndex: 10,
        }}
      >
        <div className="nav-logo-container self-center">
          <img
            src="https://res.cloudinary.com/dmzp2i2ij/image/upload/v1763062505/Portfoilio/portfolio-logo_kevogt.png"
            alt="logo"
            className="nav-logo w-12"
          />
        </div>
        <ul className="nav-links-container flex items-center justify-center gap-3">
          {navItems.map((eachItem) => {
            const Icon = eachItem.icon;
            const isActive = location.pathname === eachItem.path;
            return (
              <li
                key={eachItem.id}
                onMouseLeave={() => handleMouseLeave(eachItem.title)}
                onMouseEnter={() => handleMouseEnter(eachItem.title)}
                className=" flex flex-col items-center w-8 relative"
              >
                <Link
                  className={isActive ? "text-red-500" : ""}
                  to={eachItem.path}
                  aria-label={eachItem.title}
                >
                  <Icon />
                </Link>

                {isHovering[eachItem.title] && (
                  <p
                    className="text-xs font-medium mt-2 text-center w-20 bg-[#b7b7b764] p-1 rounded-md absolute top-full"
                    style={{
                      animation: "tagline 0.3s linear",
                    }}
                  >
                    {eachItem.title}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default NavBar;
