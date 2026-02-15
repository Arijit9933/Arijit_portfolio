import { Target, Users, Lightbulb, TrendingUp } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Strong analytical skills with focus on efficient solutions',
    },
    {
      icon: Users,
      title: 'Team Leadership',
      description: 'Experience in team building and project coordination',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Passionate about creating innovative software solutions',
    },
    {
      icon: TrendingUp,
      title: 'Growth Mindset',
      description: 'Continuous learner with optimistic approach',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Career Objective
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Motivated and detail-oriented MCA student with a strong foundation in computer
              science and software engineering. Seeking a challenging position as a Software
              Developer to apply my programming skills, problem-solving abilities, and project
              experience to build efficient and innovative software solutions.
            </p>
            <p className="text-slate-600 leading-relaxed">
              With hands-on experience in developing AI-based systems and web applications,
              I bring a unique blend of technical expertise and leadership skills, demonstrated
              through my role as Treasurer at Hijli College where I managed financial planning
              for institutional events.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-slate-50 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <Icon className="text-blue-600 mb-4" size={32} />
                  <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
