"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface Link {
  label: string;
  ariaLabel: string;
  href?: string;
}

interface NavItem {
  label: string;
  bgColor: string;
  textColor: string;
  links: Link[];
  href?: string;
}

interface CardNavProps {
  logo: string;
  logoAlt: string;
  items: NavItem[];
  baseColor: string;
  menuColor: string;
  buttonBgColor: string;
  buttonTextColor: string;
  ease: string;
}

export default function CardNav({
  logo,
  logoAlt,
  items,
  baseColor,
  menuColor,
  buttonBgColor,
  buttonTextColor,
  ease,
}: CardNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveItem(null);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    timelineRef.current = gsap.timeline({ paused: true });

    if (menuRef.current) {
      timelineRef.current
        .to(menuRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: ease,
        })
        .from(
          ".nav-card",
          {
            y: 30,
            opacity: 0,
            duration: 0.3,
            stagger: 0.05,
            ease: ease,
          },
          "-=0.2"
        );
    }
  }, [ease]);

  useEffect(() => {
    if (timelineRef.current) {
      if (isOpen) {
        timelineRef.current.play();
      } else {
        timelineRef.current.reverse();
      }
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setActiveItem(null);
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setActiveItem(null);

    // Smooth scroll to section
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Main Navigation Bar */}
      <nav
        className="backdrop-blur-md border-b"
        style={{
          backgroundColor: `${baseColor}ee`,
          borderColor: "#e5e7eb",
        }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img
                src={logo}
                alt={logoAlt}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-bold text-lg" style={{ color: menuColor }}>
                Fajar Geran Arifin
              </span>
            </div>

            {/* Menu Button */}
            <button
              onClick={toggleMenu}
              className="cursor-target px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: buttonBgColor,
                color: buttonTextColor,
              }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      {/* Dropdown Menu */}
      <div
        ref={menuRef}
        className="absolute top-full left-0 right-0 z-40 overflow-hidden shadow-2xl"
        style={{
          backgroundColor: menuColor,
          height: "0",
          opacity: 0,
        }}
      >
        <div className="container mx-auto px-4 py-8 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {items.map((item, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="nav-card group cursor-pointer cursor-target"
                onClick={() => item.href && handleNavClick(item.href)}
                onMouseEnter={() => setActiveItem(index)}
                onMouseLeave={() => setActiveItem(null)}
              >
                <div
                  className="rounded-xl p-4 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1 shadow-lg"
                  style={{
                    backgroundColor: item.bgColor,
                    color: item.textColor,
                  }}
                >
                  <h3 className="text-lg md:text-xl font-bold mb-3">
                    {item.label}
                  </h3>

                  <div className="space-y-2">
                    {item.links.map((link, linkIndex) => (
                      <div
                        key={linkIndex}
                        className="flex items-center space-x-2 opacity-70 hover:opacity-100 transition-opacity duration-200"
                      >
                        <div className="w-1.5 h-1.5 bg-current rounded-full"></div>
                        <span className="text-sm">{link.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Effect */}
                  <div
                    className={`mt-3 w-full h-0.5 bg-current transform origin-left transition-transform duration-300 ${
                      activeItem === index ? "scale-x-100" : "scale-x-0"
                    }`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
