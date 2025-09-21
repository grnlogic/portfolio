"use client";

import LightRays from "./LightRays";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 pt-20 relative overflow-hidden"
    >
      {/* Light Rays Background Effect */}
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          fadeDistance={1.0}
          saturation={1.2}
          className="opacity-60 dark:opacity-80"
        />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Profile Image Placeholder */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-4xl font-bold">FGA</span>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-white mb-4">
            Fajar Geran Arifin
          </h1>

          <div className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-semibold mb-6">
            Web Developer | Cybersecurity Enthusiast | AI Learner
          </div>

          {/* Brief Introduction */}
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Mahasiswa Teknik Informatika di Universitas Siliwangi yang
            passionate dalam pengembangan web, keamanan siber, dan kecerdasan
            buatan. Memiliki pengalaman nyata mengelola server dan mengembangkan
            sistem laporan untuk perusahaan.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6">
            <a
              href="#projects"
              className="cursor-target bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Lihat Proyek Saya
            </a>
            <a
              href="#contact"
              className="cursor-target border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200"
            >
              Hubungi Saya
            </a>
          </div>

          {/* Scroll Down Indicator */}
          <div className="animate-bounce mt-8">
            <a
              href="#about"
              className="cursor-target text-blue-600 dark:text-blue-400"
            >
              <svg
                className="w-6 h-6 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
