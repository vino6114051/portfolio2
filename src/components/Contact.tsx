import { Mail, Phone, Linkedin, Github, MapPin, Send } from 'lucide-react';

function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'vinovenkat152020@gmail.com',
      link: 'mailto:vinovenkat152020@gmail.com',
      color: 'blue',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7010968143',
      link: 'tel:+917010968143',
      color: 'green',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/vinodhini8143',
      link: 'https://www.linkedin.com/in/vinodhini8143',
      color: 'blue',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/vino6114051',
      link: 'https://github.com/vino6114051',
      color: 'gray',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
          <p className="text-gray-300 mt-4 text-lg font-medium">
            Let's discuss how I can contribute to your team
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-700 border border-slate-600 hover:border-cyan-600/50 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Send className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const colorClasses = [
                  'bg-blue-600 text-white hover:bg-blue-500',
                  'bg-cyan-600 text-white hover:bg-cyan-500',
                  'bg-blue-700 text-white hover:bg-blue-600',
                  'bg-slate-600 text-white hover:bg-slate-500',
                ];

                return (
                  <a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 rounded-lg hover:shadow-lg transition-all group"
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all transform group-hover:scale-110 ${
                        colorClasses[index % colorClasses.length]
                      }`}
                    >
                      <Icon size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium">{info.label}</p>
                      <p className="text-white group-hover:text-cyan-400 transition-colors font-semibold">
                        {info.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-700 to-slate-600 border border-cyan-600/50 rounded-xl shadow-lg p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <MapPin className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Available For</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all">
                <h4 className="font-semibold text-lg mb-2 text-cyan-400">Full-Time Positions</h4>
                <p className="text-gray-300">
                  Ready to join your team as a Frontend or React Native developer
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all">
                <h4 className="font-semibold text-lg mb-2 text-cyan-400">Remote Work</h4>
                <p className="text-gray-300">
                  Experienced with remote collaboration and agile workflows
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all">
                <h4 className="font-semibold text-lg mb-2 text-cyan-400">Quick to Start</h4>
                <p className="text-gray-300">
                  Can join immediately and contribute from day one
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 rounded-xl shadow-lg p-8 text-center border border-cyan-500/50">
          <h3 className="text-2xl font-bold text-white mb-4">
            Let's Build Something Amazing Together!
          </h3>
          <p className="text-white mb-6 max-w-2xl mx-auto font-medium">
            I'm passionate about creating impactful web and mobile applications. With 8 months
            of hands-on experience in live projects, I'm ready to bring value to your team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:vinovenkat152020@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white border border-white hover:bg-white/30 transition-all hover:scale-105 shadow-lg font-semibold"
            >
              <Mail size={20} />
              <span>Send Email</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vinodhini8143"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white border border-white hover:bg-white/30 transition-all hover:scale-105 shadow-lg font-semibold"
            >
              <Linkedin size={20} />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <footer className="mt-20 text-center text-gray-400 pb-8">
        <p className="text-sm">
          © 2024 Vinodhini V. Built with React & Tailwind CSS
        </p>
        <p className="text-xs mt-2">
          Designed with passion for creating exceptional user experiences
        </p>
      </footer>
    </section>
  );
}

export default Contact;
