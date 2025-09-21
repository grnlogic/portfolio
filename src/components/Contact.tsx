"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format pesan untuk WhatsApp
    const message = `Halo Fajar, saya ${formData.name}

Email: ${formData.email}
Subjek: ${formData.subject}

Pesan:
${formData.message}

Terima kasih!`;

    // Encode pesan untuk URL WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/6281395195039?text=${encodedMessage}`;

    // Buka WhatsApp
    window.open(whatsappURL, "_blank");

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "📱",
      url: "https://github.com/grnlogic",
      color: "hover:text-gray-800 dark:hover:text-gray-300",
    },
    {
      name: "LinkedIn",
      icon: "💼",
      url: "#",
      color: "hover:text-blue-600 dark:hover:text-blue-400",
    },
    {
      name: "Email",
      icon: "📧",
      url: "mailto:237006079@student.unsil.ac.id",
      color: "hover:text-red-600 dark:hover:text-red-400",
    },
    {
      name: "WhatsApp",
      icon: "💬",
      url: "https://wa.me/6281395195039",
      color: "hover:text-green-600 dark:hover:text-green-400",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
              Mari Berkolaborasi
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-300 mt-4 max-w-2xl mx-auto">
              Tertarik untuk berkolaborasi atau ingin berdiskusi tentang proyek?
              Jangan ragu untuk menghubungi saya!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
                  Mari Terhubung
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Saya selalu terbuka untuk diskusi tentang teknologi, peluang
                  kolaborasi, atau sekadar berbagi pengalaman dalam dunia
                  programming dan cybersecurity.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white">
                      Lokasi
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300">
                      Tasikmalaya, Jawa Barat
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl">🎓</div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white">
                      Pendidikan
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300">
                      Teknik Informatika - Universitas Siliwangi
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl">�</div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white">
                      Email
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300">
                      237006079@student.unsil.ac.id
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl">💬</div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white">
                      WhatsApp
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300">
                      +62 813-9519-5039
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-4">
                  Temukan Saya Di:
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`cursor-target flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-slate-800 rounded-lg text-xl transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${social.color}`}
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
                Kirim Pesan
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800 dark:text-white transition-all duration-200"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800 dark:text-white transition-all duration-200"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Subjek
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800 dark:text-white transition-all duration-200"
                    placeholder="Perihal pesan Anda"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800 dark:text-white transition-all duration-200 resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="cursor-target w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Kirim ke WhatsApp 💬
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
