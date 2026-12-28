// useMetadata.js
"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Icon from "./favicon.ico"

export const useMetadata = () => {
  const [metadata, setMetadata] = useState({
    title: '',
    description: '',
    icon:Icon
  });
  const router = useRouter();

  useEffect(() => {
    if (!router) return;

    const handleMetadata = () => {
      const { pathname } = router;
      if (pathname === "/") {
        setMetadata({
          title: "Tun Yar Zar Toe — Software Engineer",
          description: "Portfolio of Tun Yar Zar Toe, a software engineer based in Tokyo (JLPT N2, Java 3級) experienced in React, Next.js, Java, and C#/.NET.",
        });
      } else if (pathname === "/about") {
        setMetadata({
          title: "About | Tun Yar Zar Toe",
          description: "Background, technical skills, and career timeline of Tun Yar Zar Toe in Myanmar and Tokyo, Japan.",
        });
      } else if (pathname === "/credentials") {
        setMetadata({
          title: "Credentials & Experience | Tun Yar Zar Toe",
          description: "Verified certifications (JLPT N2, Java Level 3, Gemini Certified Student), work history, and education.",
        });
      } else if (pathname === "/services") {
        setMetadata({
          title: "Capabilities | Tun Yar Zar Toe",
          description: "Full-stack web development, backend API design, and bilingual engineering collaboration.",
        });
      } else if (pathname === "/work") {
        setMetadata({
          title: "Work & Projects | Tun Yar Zar Toe",
          description: "Web applications and software projects built by Tun Yar Zar Toe.",
        });
      } else if (pathname === "/contact") {
        setMetadata({
          title: "Contact | Tun Yar Zar Toe",
          description: "Contact Tun Yar Zar Toe in Tokyo for software engineering roles and collaborations.",
        });
      } else if (pathname === "/404") {
        setMetadata({
          title: "404 - Page Not Found | Tun Yar Zar Toe",
          description: "The page you are looking for does not exist.",
        });
      } else {
        setMetadata({
          title: "Tun Yar Zar Toe | Portfolio",
          description: "Software engineering portfolio of Tun Yar Zar Toe.",
        });
      }
    };
    handleMetadata();

    if (router.events) {
      router.events.on("routeChangeComplete", handleMetadata);
    }

    return () => {
      if (router.events) {
        router.events.off("routeChangeComplete", handleMetadata);
      }
    };
  }, [router, router?.pathname]);

  return metadata;
};
