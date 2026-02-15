import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'arijitmaity9933@gmail.com',
      link: 'mailto:arijitmaity9933@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-7477514436',
      link: 'tel:+917477514436',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: '#',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Kharagpur, West Bengal, India',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be
            part of your vision. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Icon className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 mb-1">{item.label}</p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-slate-600 hover:text-blue-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-600">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-6 bg-slate-50 rounded-xl">
              <h4 className="font-bold text-slate-800 mb-3">Current Status</h4>
              <p className="text-slate-600 mb-4">
                Pursuing MCA and actively seeking opportunities for Software Developer roles.
                Available for full-time positions starting August 2025.
              </p>
              <a
                href="/My_resume.pdf"
                download
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                Download Resume
                <Send size={16} />
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">Let's Work Together</h3>
            <p className="text-blue-100 mb-8 leading-relaxed">
              I'm passionate about leveraging technology to solve real-world problems. With
              expertise in full-stack development, AI/ML, and a strong foundation in computer
              science, I'm ready to contribute to innovative projects.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                <p className="text-blue-50">Available for freelance projects</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                <p className="text-blue-50">Open to full-time opportunities</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                <p className="text-blue-50">Ready for collaborative projects</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-blue-400">
              <p className="text-blue-100 text-sm">
                "Building efficient and innovative software solutions with a focus on quality and
                user experience."
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-slate-50 rounded-xl">
            <p className="text-slate-600 mb-4">
              Let's connect and discuss how we can work together
            </p>
            <a
              href="mailto:arijitmaity9933@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Send size={20} />
              Send an Email
            </a>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-slate-200">
        <div className="text-center text-slate-600">
          <p>© 2026 Arijit Maity. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
}
