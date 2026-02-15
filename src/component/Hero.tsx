import { ArrowDown, Download, Linkedin, Mail, Phone } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800"
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8 inline-block">
          <img
            src="/WhatsApp_Image_2026-02-15_at_12.15.04_PM.jpeg"
            alt="Arijit Maity"
            className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-2xl mx-auto"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          Arijit Maity
        </h1>

        <p className="text-xl md:text-2xl text-blue-200 mb-8">
          Software Developer | MCA Student
        </p>

        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-12">
          Motivated and detail-oriented professional with a strong foundation in computer science
          and software engineering, passionate about building efficient and innovative solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="/My_resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
          >
            <Download size={20} />
            Download Resume
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-lg hover:bg-white/20 transition-all transform hover:scale-105"
          >
            Contact Me
          </button>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          <a
            href="mailto:arijitmaity9933@gmail.com"
            className="text-white hover:text-blue-300 transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a
            href="tel:+917477514436"
            className="text-white hover:text-blue-300 transition-colors"
            aria-label="Phone"
          >
            <Phone size={24} />
          </a>
          <a
            href="#"
            className="text-white hover:text-blue-300 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-white"
          aria-label="Scroll down"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
