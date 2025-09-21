export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
              Tentang Saya
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Profile Information */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-4">
                Profil Singkat
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Nama saya Fajar Geran Arifin, seorang mahasiswa Teknik
                Informatika di Universitas Siliwangi yang memiliki ketertarikan
                mendalam pada pengembangan web, keamanan siber, dan kecerdasan
                buatan.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Selain kuliah, saya juga aktif mengikuti magang, salah satunya
                di pabrik bako roko Padud Jaya, di mana saya dipercaya
                mengembangkan dan mengelola dua server asli untuk sistem laporan
                keuangan dan laporan harian. Pengalaman itu menjadi pencapaian
                besar yang memperkuat kemampuan saya di dunia kerja.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-blue-50 dark:bg-slate-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    2+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Server Dikelola
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-slate-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    5+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Proyek Selesai
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Interests */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-4">
                Minat Pribadi
              </h3>

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-lg">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center">
                    <span className="mr-2">�</span>
                    Minat & Hobi
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Tertarik dengan budaya dan teknologi global, senang
                    mengeksplorasi musik dan konten kreatif. Aktif bermain
                    rhythm games yang melatih fokus dan koordinasi.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-lg">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center">
                    <span className="mr-2">⚡</span>
                    Hobi Editing & Eksperimen
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Editing konten dan eksperimen dengan AI, server, dan
                    keamanan aplikasi.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-lg">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center">
                    <span className="mr-2">🤝</span>
                    Nilai dalam Kolaborasi
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Mengutamakan komunikasi yang jelas, kepercayaan tim, dan
                    pendekatan yang kolaboratif dalam setiap proyek.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
