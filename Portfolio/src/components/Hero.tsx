import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent animate-gradient">
              Hari Priya R
            </h1>
            <p className="text-2xl md:text-3xl text-slate-700 mb-4 font-light">
              Computer Science Engineer
            </p>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Passionate about full-stack development and data analysis.
              Building innovative solutions with modern technologies.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-12 animate-fade-in-up animation-delay-200">
            <a href="mailto:haripriyar034@gmail.com" className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-all duration-300 hover:scale-110">
              <Mail className="w-5 h-5" />
              <span>haripriyar034@gmail.com</span>
            </a>
            <a href="tel:6382827892" className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-all duration-300 hover:scale-110">
              <Phone className="w-5 h-5" />
              <span>6382827892</span>
            </a>
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="w-5 h-5" />
              <span>Chennai, India</span>
            </div>
          </div>

          <div className="flex justify-center gap-6 animate-fade-in-up animation-delay-400">
            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
              Get In Touch
            </a>
            <a href="#projects" className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
              View Work
            </a>
          </div>

          <div className="flex justify-center gap-6 mt-12 animate-fade-in-up animation-delay-600">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 text-slate-700 hover:text-blue-600">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 text-slate-700 hover:text-slate-900">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}
