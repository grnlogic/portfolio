export default function Skills() {
  const skillCategories = [
    {
      title: "Web Development",
      icon: "🌐",
      skills: [
        { name: "Next.js", level: 85 },
        { name: "React", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Spring Boot (Java)", level: 75 },
        { name: "Django (Python)", level: 70 },
        { name: "Laravel", level: 65 },
        { name: "PostgreSQL", level: 80 },
        { name: "MySQL", level: 75 },
      ],
    },
    {
      title: "Cybersecurity",
      icon: "🔒",
      skills: [
        { name: "Metasploit", level: 70 },
        { name: "SQL Injection", level: 75 },
        { name: "RAT Testing", level: 65 },
        { name: "Reverse Engineering APK", level: 70 },
        { name: "Frida", level: 60 },
        { name: "Objection", level: 60 },
        { name: "AVD/Genymotion", level: 75 },
      ],
    },
    {
      title: "AI & Tools",
      icon: "🤖",
      skills: [
        { name: "Computer Vision", level: 70 },
        { name: "Django + AI Integration", level: 75 },
        { name: "Ngrok", level: 85 },
        { name: "Railway", level: 80 },
        { name: "VPS/Ubuntu Server", level: 80 },
        { name: "Figma (UI/UX)", level: 70 },
        { name: "GitHub", level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
              Bidang Keahlian
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-300 mt-4 max-w-2xl mx-auto">
              Berikut adalah teknologi dan tools yang saya kuasai dalam
              pengembangan web, keamanan siber, dan kecerdasan buatan.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Category Header */}
                <div className="text-center mb-6">
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <div className="bg-blue-50 dark:bg-slate-700 rounded-lg p-6 max-w-4xl mx-auto">
              <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                Selalu Belajar & Berkembang
              </h4>
              <p className="text-slate-600 dark:text-slate-300">
                Saya terus mengasah kemampuan melalui proyek nyata, eksperimen,
                dan pembelajaran berkelanjutan. Tertarik untuk berkolaborasi?
                Mari berdiskusi!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
