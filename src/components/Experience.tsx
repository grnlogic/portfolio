export default function Experience() {
  const experiences = [
    {
      title: "Server Administrator & Developer",
      company: "Pabrik Bako Roko Padud Jaya",
      type: "Magang",
      period: "2023 - 2024",
      location: "Indonesia",
      description:
        "Dipercaya mengembangkan dan mengelola dua server asli untuk sistem laporan keuangan dan laporan harian.",
      achievements: [
        "Berhasil mengelola 2 server asli perusahaan",
        "Mengembangkan sistem laporan keuangan berbasis Spring Boot + PostgreSQL",
        "Membangun sistem laporan harian yang digunakan langsung oleh karyawan",
        "Melakukan deployment dan maintenance sistem secara mandiri",
        "Sistem berhasil diimplementasi dan dipakai dalam operasional harian",
      ],
      tech: ["Spring Boot", "PostgreSQL", "Server Management", "Java", "Linux"],
      icon: "🏭",
    },
  ];

  const achievements = [
    {
      title: "Server Management Excellence",
      description:
        "Berhasil mengelola 2 server asli saat magang, termasuk deployment dan maintenance",
      icon: "🖥️",
      highlight: true,
    },
    {
      title: "Production Systems",
      description:
        "Membangun beberapa sistem web internal yang benar-benar dipakai perusahaan",
      icon: "⚙️",
      highlight: true,
    },
    {
      title: "Cybersecurity Practice",
      description:
        "Belajar dan mempraktikkan keamanan siber dengan pendekatan ethical hacking",
      icon: "🛡️",
      highlight: false,
    },
    {
      title: "AI Integration",
      description:
        "Mengintegrasikan AI dengan backend (Django + PostgreSQL) untuk deteksi sampah",
      icon: "🤖",
      highlight: false,
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
              Pengalaman & Pencapaian
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-300 mt-4 max-w-2xl mx-auto">
              Pengalaman nyata dalam mengelola server dan mengembangkan sistem
              yang digunakan dalam lingkungan produksi.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-8 text-center">
              Riwayat Pengalaman
            </h3>

            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800"></div>

                {/* Experience Card */}
                <div className="flex items-start space-x-6 mb-12">
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                    {exp.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-slate-800 dark:text-white">
                          {exp.title}
                        </h4>
                        <div className="text-blue-600 dark:text-blue-400 font-medium">
                          {exp.company}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {exp.type} • {exp.location}
                        </div>
                      </div>
                      <div className="mt-2 md:mt-0">
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 mb-4">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Key Achievements:
                      </h5>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="flex items-start space-x-2 text-slate-600 dark:text-slate-300"
                          >
                            <span className="text-blue-600 dark:text-blue-400 mt-1">
                              •
                            </span>
                            <span className="text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h5 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Technologies Used:
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-2 py-1 rounded text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Achievements Grid */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-8 text-center">
              Pencapaian Utama
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                    achievement.highlight
                      ? "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-2 border-blue-200 dark:border-blue-700"
                      : "bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className={`text-2xl ${
                        achievement.highlight ? "animate-pulse" : ""
                      }`}
                    >
                      {achievement.icon}
                    </div>
                    <div>
                      <h4
                        className={`font-semibold mb-2 ${
                          achievement.highlight
                            ? "text-blue-800 dark:text-blue-300"
                            : "text-slate-800 dark:text-white"
                        }`}
                      >
                        {achievement.title}
                      </h4>
                      <p
                        className={`text-sm ${
                          achievement.highlight
                            ? "text-blue-700 dark:text-blue-400"
                            : "text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 text-white">
              <h4 className="text-xl font-semibold mb-3">
                Siap untuk Tantangan Berikutnya
              </h4>
              <p className="mb-4 opacity-90">
                Dengan pengalaman mengelola server produksi dan mengembangkan
                sistem enterprise, saya siap menghadapi tantangan proyek yang
                lebih besar.
              </p>
              <a
                href="#contact"
                className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Mari Berkolaborasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
