import { GraduationCap, Target, Zap } from 'lucide-react';

function About() {
  const skills = {
    frontend: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive UI'],
    backend: ['Django (Basics)', 'REST API', 'Axios/Fetch', 'MySQL'],
    tools: ['Git & GitHub', 'Expo & EAS Build', 'Postman', 'VS Code', 'LocalStorage'],
  };

  const strengths = [
    'Quick learner',
    'Strong problem-solving skills',
    'Adaptable to new technologies',
    'Debugging & troubleshooting',
    'Positive attitude & teamwork',
  ];

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 border border-blue-600/50 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-cyan-600/50 transition-all hover:scale-105">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-gray-200">
                B.E. Electronics & Communication Engineering
              </p>
              <p className="text-gray-400">Graduated: 2024</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-700 border border-blue-600/50 p-8 rounded-xl shadow-lg hover:shadow-xl hover:border-cyan-600/50 transition-all hover:scale-105">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Target className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Career Objective</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Motivated and enthusiastic Frontend & Mobile Developer with hands-on experience
              gained through live projects and professional internships. Seeking a challenging
              role to contribute technical skills and grow as a software developer.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 border-2 border-blue-600/50 p-6 rounded-xl hover:border-cyan-600/50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">Frontend</h4>
              <div className="space-y-2">
                {skills.frontend.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-slate-700 px-4 py-2 rounded-lg text-gray-200 text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 border-2 border-blue-600/50 p-6 rounded-xl hover:border-cyan-600/50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">Backend & Database</h4>
              <div className="space-y-2">
                {skills.backend.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-slate-700 px-4 py-2 rounded-lg text-gray-200 text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 border-2 border-blue-600/50 p-6 rounded-xl hover:border-cyan-600/50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">Tools & Technologies</h4>
              <div className="space-y-2">
                {skills.tools.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-slate-700 px-4 py-2 rounded-lg text-gray-200 text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 p-8 rounded-xl text-white shadow-lg border border-cyan-500/50">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <Zap size={28} />
            <h3 className="text-3xl font-bold">Key Strengths</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {strengths.map((strength, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-lg text-center hover:bg-white/20 transition-all font-medium"
              >
                {strength}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
