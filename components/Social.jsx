import Link from "next/link";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

const socials = [
  { label: "GitHub", icon: <FaGithub />, path: "https://github.com/sailanka02" },
  { label: "LinkedIn", icon: <FaLinkedinIn />, path: "https://www.linkedin.com/in/sai-lanka-b78b76196/" },
  { label: "Email", icon: <BiLogoGmail />, path: "mailto:saip.lanka02@gmail.com" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link
            key={index}
            href={item.path}
            aria-label={item.label}
            target={item.path.startsWith("http") ? "_blank" : undefined}
            rel={item.path.startsWith("http") ? "noopener noreferrer" : undefined}
            className={iconStyles}
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
