export default function Projects() {
  const projects = [
    {
      title: "Kos-App",
      description:
        "Aplikasi pencarian kos berbasis Spring Boot + React yang diusulkan ke program P2MW kategori Bisnis Digital.",
      tech: ["Spring Boot", "React", "PostgreSQL", "Java"],
      status: "Completed",
      type: "Web Application",
      icon: "🏠",
    },
    {
      title: "Sistem Laporan Sales Keuangan",
      description:
        "Web internal untuk laporan keuangan berbasis Spring Boot + PostgreSQL yang dihosting di server asli perusahaan Padud Jaya.",
      tech: ["Spring Boot", "PostgreSQL", "Java", "Server Management"],
      status: "Production",
      type: "Enterprise System",
      icon: "💰",
    },
    {
      title: "Sistem Laporan Harian",
      description:
        "Web untuk pencatatan laporan produksi harian yang sukses dideploy dan dipakai langsung oleh karyawan.",
      tech: ["Spring Boot", "PostgreSQL", "Java", "Production"],
      status: "Live",
      type: "Production System",
      icon: "📊",
    },
    {
      title: "AI Deteksi Sampah",
      description:
        "Sistem berbasis Django + AI Model untuk mendeteksi jenis sampah dari kamera/gambar menggunakan Computer Vision.",
      tech: ["Django", "Python", "AI/ML", "Computer Vision", "PostgreSQL"],
      status: "Completed",
      type: "AI Project",
      icon: "♻️",
    },
    {
      title: "Eksperimen Keamanan",
      description:
        "Pengujian SQL Injection pada web buatan sendiri dan RAT Testing di Ubuntu + Inject ke MOD APK untuk latihan reverse engineering.",
      tech: ["Metasploit", "SQL Injection", "RAT", "Android Security"],
      status: "Research",
      type: "Security Research",
      icon: "🔒",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live":
      case "Production":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Research":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
              Proyek yang Pernah Dibuat
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-300 mt-4 max-w-2xl mx-auto">
              Berikut adalah beberapa proyek yang telah saya kerjakan, mulai
              dari aplikasi web, sistem enterprise, hingga penelitian keamanan
              siber.
            </p>

            {/* Development Notice */}
            <div className="mt-6 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-yellow-600 dark:text-yellow-400">🚧</span>
                <p className="text-yellow-800 dark:text-yellow-300 font-medium text-sm">
                  Demo & Repository sedang dalam tahap pengembangan
                </p>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="cursor-target bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-blue-100 dark:border-slate-600"
              >
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{project.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
                        {project.title}
                      </h3>
                      <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                        {project.type}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Project Description */}
                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links (placeholder) */}
                <div className="mt-6 flex space-x-3">
                  <button
                    className="flex-1 bg-gray-400 text-white py-2 px-4 rounded-lg text-sm font-medium cursor-not-allowed opacity-75"
                    disabled
                  >
                    🚧 Under Development
                  </button>
                  {project.status === "Live" ||
                  project.status === "Production" ? (
                    <button
                      className="flex-1 border border-gray-300 dark:border-slate-600 text-gray-600 dark:text-slate-400 py-2 px-4 rounded-lg text-sm font-medium cursor-not-allowed"
                      disabled
                    >
                      Demo Maintenance
                    </button>
                  ) : (
                    <button className="flex-1 border border-gray-300 dark:border-slate-600 text-gray-600 dark:text-slate-400 py-2 px-4 rounded-lg text-sm font-medium cursor-not-allowed">
                      Demo N/A
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-lg p-8 max-w-4xl mx-auto">
              <h4 className="text-xl font-semibold text-slate-800 dark:text-white mb-3">
                Tertarik Berkolaborasi?
              </h4>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Saya selalu terbuka untuk proyek baru dan peluang kolaborasi
                yang menarik.
              </p>
              <a
                href="#contact"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Mari Berdiskusi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
