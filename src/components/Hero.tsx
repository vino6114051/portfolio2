import { Github, Linkedin, Mail, Code2 } from 'lucide-react';

function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-full text-5xl font-bold shadow-2xl">
            V
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-4">
            VINODHINI V
          </h1>

          <p className="text-2xl md:text-3xl font-bold text-cyan-400 mb-6">
            Frontend & Mobile Developer
          </p>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
            Motivated React & React Native developer with 5 months of live project experience.
            Passionate about building real-world applications and solving complex problems with clean, efficient code.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="https://github.com/vino6114051"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white border-2 border-slate-600 rounded-lg hover:bg-slate-700 hover:border-slate-500 transition-all hover:scale-105 shadow-lg font-semibold"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/vinodhini8143"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all hover:scale-105 shadow-lg font-semibold"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <a
              href="mailto:vinovenkat152020@gmail.com"
              className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-medium"
            >
              <Mail size={20} />
              <span>vinovenkat152020@gmail.com</span>
            </a>
          </div>

          <button
            onClick={() => scrollToSection('projects')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 transition-all hover:scale-105 shadow-lg font-semibold"
          >
            <Code2 size={20} />
            <span>View My Work</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
