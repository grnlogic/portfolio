export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
      ],
    },
    {
      title: "Connect",
      links: [
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
        { name: "GitHub", href: "https://github.com/grnlogic" },
        { name: "LinkedIn", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="md:col-span-1">
              <div className="text-2xl font-bold text-blue-400 mb-4">
                Fajar Geran Arifin
              </div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Web Developer | Cybersecurity Enthusiast | AI Learner
              </p>
              <p className="text-slate-400 text-sm">
                Membangun solusi digital yang inovatif dengan passion dalam
                teknologi dan keamanan siber.
              </p>
            </div>

            {/* Links Sections */}
            <div className="md:col-span-2">
              <div className="grid sm:grid-cols-2 gap-8">
                {footerLinks.map((section, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-white mb-4">
                      {section.title}
                    </h4>
                    <ul className="space-y-2">
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a
                            href={link.href}
                            className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 pt-8">
            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-slate-400 text-sm">
                © {currentYear} Fajar Geran Arifin. All rights reserved.
              </div>

              {/* Tech Stack Credit */}
              <div className="text-slate-400 text-sm flex items-center space-x-2">
                <span>Built with</span>
                <span className="text-blue-400">Next.js</span>
                <span>&</span>
                <span className="text-blue-400">Tailwind CSS</span>
                <span className="text-red-500">♥</span>
              </div>

              {/* Back to Top */}
              <a
                href="#home"
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-all duration-200 hover:-translate-y-1"
                aria-label="Back to top"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
