import Link from "next/link";
import React from "react";
import {
  RiGithubFill,
  RiInstagramFill,
  RiLinkedinBoxFill,
  RiTwitterXFill,
  RiYoutubeFill,
} from "react-icons/ri";

const SocialIcons = () => {
  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/tunyarzartoe",
      icon: <RiGithubFill />,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/tunyarzartoe/",
      icon: <RiLinkedinBoxFill />,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@tunyarzartoe",
      icon: <RiYoutubeFill />,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/tunyarzartoe",
      icon: <RiInstagramFill />,
    },
    {
      name: "X",
      href: "https://x.com/tunyarzartoe",
      icon: <RiTwitterXFill />,
    },
  ];

  return (
    <div className="flex items-center gap-2.5 pt-1">
      {socials.map((social) => (
        <Link
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 text-lg transition-colors"
        >
          {social.icon}
        </Link>
      ))}
    </div>
  );
};

export default SocialIcons;
