import { Brain, Globe, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      icon: Brain,
      title: 'Script Vision',
      subtitle: 'Automated Handwritten Answer Evaluation System',
      period: 'March 2025 - Aug 2025',
      description:
        'Developed an AI-based system using OCR and Machine Learning to automatically evaluate handwritten answers, improving grading efficiency and accuracy.',
      technologies: ['Python', 'Tkinter', 'EasyOCR', 'Google Gemini API', 'Machine Learning'],
      color: 'blue',
    },
    {
      icon: Globe,
      title: 'Online Examination System',
      subtitle: 'Secure Web-Based Exam Platform',
      period: 'March 2023 - Oct 2023',
      description:
        'Built a secure web-based examination system with automated evaluation and instant results, ensuring data integrity and smooth user experience.',
      technologies: ['PHP', 'CodeIgniter', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
      color: 'green',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Academic Projects
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group bg-slate-50 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div
                  className={`p-6 ${
                    project.color === 'blue' ? 'bg-blue-600' : 'bg-green-600'
                  }`}
                >
                  <Icon className="text-white mb-4" size={40} />
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-blue-100 text-sm mb-2">{project.subtitle}</p>
                  <p className="text-blue-200 text-sm">{project.period}</p>
                </div>

                <div className="p-6">
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white text-slate-700 text-sm rounded-full border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-slate-800 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Want to see more of my work?
          </h3>
          <p className="text-slate-300 mb-6">
            Check out my GitHub for more projects and contributions
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-800 rounded-lg hover:bg-slate-100 transition-colors font-medium"
          >
            Visit GitHub
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
