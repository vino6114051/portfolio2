import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

function Experience() {
  const experiences = [
    {
      company: 'Thiran360AI',
      role: 'Live Project Intern',
      duration: '5 Months',
      location: 'Live Project Experience',
      type: 'current',
      achievements: [
        'Worked on live, production-level projects',
        'Built dashboards, booking systems, and dynamic UI pages using React',
        'Implemented authentication workflows and localStorage backend simulation',
        'Developed role-based navigation and user management features',
        'Gained exposure to project structuring and real-time team collaboration',
      ],
    },
    {
      company: 'Shiash Info Solutions',
      role: 'Online Intern',
      duration: '3 Months',
      location: 'Sholinganallur',
      type: 'completed',
      achievements: [
        'Worked on web development fundamentals using React',
        'Built frontend components and practiced real-time project workflows',
        'Improved understanding of routing, state handling, and API consumption',
        'Learned industry-standard coding practices and version control',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
          <p className="text-gray-300 mt-4 text-lg font-medium">
            8 Months of hands-on internship experience building real-world applications
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-xl shadow-lg hover:shadow-2xl transition-all p-8 border-l-4 border-cyan-600 hover:border-cyan-500"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                      <Briefcase className="text-cyan-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <p className="text-xl text-cyan-400 font-semibold">{exp.company}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 md:mt-0">
                  {exp.type === 'current' && (
                    <span className="inline-block px-4 py-1 bg-cyan-600 text-white rounded-full text-sm font-semibold">
                      Current
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6 text-gray-200">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-cyan-400" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-cyan-400" />
                  <span>{exp.location}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-white text-lg mb-3">Key Achievements:</h4>
                {exp.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-cyan-400 flex-shrink-0 mt-0.5"
                    />
                    <p className="text-gray-200">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-700 to-cyan-600 rounded-xl p-8 text-white text-center shadow-lg border border-cyan-500/50">
          <h3 className="text-2xl font-bold mb-4">What I Bring</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all font-semibold">
              <div className="text-3xl font-black mb-2">8+</div>
              <div className="text-sm">Months Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all font-semibold">
              <div className="text-3xl font-black mb-2">5+</div>
              <div className="text-sm">Live Projects</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all font-semibold">
              <div className="text-3xl font-black mb-2">100%</div>
              <div className="text-sm">Commitment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
