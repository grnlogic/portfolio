"use client";

import CardNav from "./CardNav";

export default function Header() {
  const items = [
    {
      label: "About",
      bgColor: "#3b82f6",
      textColor: "#fff",
      href: "#about",
      links: [
        { label: "Profil Singkat", ariaLabel: "About Profile" },
        { label: "Minat & Hobi", ariaLabel: "About Interests" },
      ],
    },
    {
      label: "Skills",
      bgColor: "#1d4ed8",
      textColor: "#fff",
      href: "#skills",
      links: [
        { label: "Web Development", ariaLabel: "Web Development Skills" },
        { label: "Cybersecurity", ariaLabel: "Cybersecurity Skills" },
        { label: "AI & Tools", ariaLabel: "AI and Tools" },
      ],
    },
    {
      label: "Projects",
      bgColor: "#1e40af",
      textColor: "#fff",
      href: "#projects",
      links: [
        { label: "Kos-App", ariaLabel: "Kos Application" },
        { label: "Sistem Laporan", ariaLabel: "Report Systems" },
        { label: "AI Detection", ariaLabel: "AI Detection Projects" },
      ],
    },
    {
      label: "Experience",
      bgColor: "#1e3a8a",
      textColor: "#fff",
      href: "#experience",
      links: [
        { label: "Magang Padud Jaya", ariaLabel: "Internship Experience" },
        { label: "Server Management", ariaLabel: "Server Management" },
      ],
    },
    {
      label: "Contact",
      bgColor: "#1e293b",
      textColor: "#fff",
      href: "#contact",
      links: [
        { label: "Email", ariaLabel: "Email Contact" },
        { label: "WhatsApp", ariaLabel: "WhatsApp Contact" },
        { label: "GitHub", ariaLabel: "GitHub Profile" },
      ],
    },
  ];

  return (
    <CardNav
      logo="/logo.svg"
      logoAlt="Fajar Geran Arifin Logo"
      items={items}
      baseColor="#fff"
      menuColor="#0f172a"
      buttonBgColor="#3b82f6"
      buttonTextColor="#fff"
      ease="power3.out"
    />
  );
}
