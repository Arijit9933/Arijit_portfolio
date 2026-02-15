import { Code, Database, TestTube, Wrench, Workflow } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      skills: ['Java', 'C', 'C++', 'Python', 'JavaScript'],
      color: 'blue',
    },
    {
      icon: Database,
      title: 'Database',
      skills: ['SQL', 'MySQL', 'Oracle', 'MS SQL Server'],
      color: 'green',
    },
    {
      icon: TestTube,
      title: 'Testing Tools',
      skills: ['Manual Testing'],
      color: 'orange',
    },
    {
      icon: Wrench,
      title: 'Software & Tools',
      skills: ['Jupyter Notebook', 'MS Excel', 'MS Word', 'GitHub', 'MS PowerPoint'],
      color: 'cyan',
    },
    {
      icon: Workflow,
      title: 'Methodologies',
      skills: ['SDLC', 'Agile (Scrum)'],
      color: 'slate',
    },
  ];

  const softSkills = [
    'Team Building',
    'Communication',
    'Leadership & Management',
    'Problem Solving',
    'Coordination',
    'Optimistic Mindset',
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
      cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-200' },
      slate: { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200' },
    };
    return colors[color];
  };

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colors = getColorClasses(category.color);
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 ${colors.bg} rounded-lg`}>
                    <Icon className={colors.text} size={24} />
                  </div>
                  <h3 className="font-bold text-slate-800">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 ${colors.bg} ${colors.text} text-sm rounded-full border ${colors.border}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
            Soft Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-blue-50 text-blue-600 rounded-full border border-blue-200 font-medium hover:bg-blue-100 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
