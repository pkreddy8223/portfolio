import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { InstagramIcon } from "@/components/ui/svgs/instagramIcon";
import { GithubDark } from "@/components/ui/svgs/githubDark";
import { Linkedin } from "@/components/ui/svgs/linkedin";
import { Gmail } from "@/components/ui/svgs/gmail";

type SocialLink = {
  id: number;
  title: string;
  icon: React.ReactNode;
  url: string;
};

const socialLinks: SocialLink[] = [
  {
    id: 1,
    title: "Mail",
    icon: <Gmail height={16} />,
    url: "mailto:pkreddy8223@gmail.com",
  },
  {
    id: 2,
    title: "LinkedIn",
    icon: <Linkedin height={20} />,
    url: "https://www.linkedin.com/in/pavan-rdy/",
  },
  {
    id: 3,
    title: "GitHub",
    icon: <GithubDark height={20} />,
    url: "xxxxx",
  },
  {
    id: 4,
    title: "Instagram",
    icon: <InstagramIcon height={26} />,
    url: "https://www.instagram.com/pavan.rdy/",
  },
];

const ProfileCard = () => {
  return (
    <div
      className="profile-card-container p-3 pb-5 mb-3 sm:mb-3 backdrop-blur-lg bg-white/10 rounded-xl flex flex-col items-center shadow-lg border border-white/10"
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow:
          "0 8px 30px 0px rgba(255, 255, 255, 0.1), " +
          "inset 0 1px 0 rgba(255, 255, 255, 0.1), " +
          "inset 0 -1px 0 rgba(255, 255, 255, 0.1), " +
          "inset 0 0 10px 1px rgba(255, 255, 255, 0.12)",
        zIndex: 10,
      }}
    >
      <div className="profile-card-image-container mb-3">
        <img
          src="https://res.cloudinary.com/dmzp2i2ij/image/upload/v1763045773/Portfoilio/profile-pic.png"
          alt="profile-image"
          className="profile-card-image w-72 sm:w-80 rounded-lg"
        />
      </div>
      <div className="profile-card-content-container text-center">
        {/* <h1 className="profile-card-name mb-1 text-2xl sm:text-xl font-bold">
          Pavan Kumar Reddy
        </h1> */}
        <EncryptedText
          charset="びズゲゟささごずだづじだボモプ"
          className="profile-card-name mb-1 text-2xl sm:text-xl font-bold"
          text="Pavan Kumar Reddy"
          revealDelayMs={60}
        />
        <p className="profile-card-title mb-1 mt-2 text-sm font-medium text-gray-300">
          Software Developer
        </p>
        <p className="text-sm font-medium mb-2 text-gray-400">(Open to work)</p>
        <div className="profile-card-social-links-container mb-6 flex justify-center gap-3 mt-3">
          {socialLinks.map((eachLink) => {
            return (
              <div
                key={eachLink.id}
                className="profile-card-social-link-container"
              >
                <a
                  href={eachLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="outline-2 outline-[#a3a3a3c1] p-2 w-10 h-10 flex justify-center items-center rounded-full mr-2">
                    {eachLink.icon}
                  </div>
                </a>
              </div>
            );
          })}
        </div>
        <div className="profile-card-button-container">
          <Link to="/contact">
            <Button
              className="w-40 bg-[#d0020c]  text-white border-0 hover:bg-red-600 text-md font-medium rounded-4xl h-14 hover:rounded-3xl hover:font-bold"
              variant="outline"
            >
              Lets Talk
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
