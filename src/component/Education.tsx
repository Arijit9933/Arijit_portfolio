import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Master of Computer Applications',
      institution: 'Maulana Abul Kalam Azad University of Technology',
      period: 'Sep 2023 – Aug 2025',
      percentage: '70.8%',
      status: 'In Progress',
    },
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'Vidyasagar University',
      period: 'Aug 2020 – Jun 2023',
      percentage: '76.12%',
      status: 'Completed',
    },
    {
      degree: 'XII (WBCHSE)',
      institution: 'Hijli High School, Kharagpur',
      period: '2019 – 2020',
      percentage: '73%',
      status: 'Completed',
    },
    {
      degree: 'X (WBBSE)',
      institution: 'Hijli High School, Kharagpur',
      period: '2017 – 2018',
      percentage: '54.55%',
      status: 'Completed',
    },
  ];

  const extraCurricular = {
    title: 'Treasurer',
    organization: 'Hijli College',
    period: 'Sept 2021 – 2022',
    achievement:
      'Spearheaded financial planning and budgeting for institutional events, managing an annual fund of Rs 5 lakh.',
  };

  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Education
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <GraduationCap className="text-blue-600" size={28} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-800">{edu.degree}</h3>
                    {edu.status === 'In Progress' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 mb-2">{edu.institution}</p>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                    <Calendar size={16} />
                    {edu.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="text-blue-600" size={20} />
                    <span className="font-bold text-blue-600">{edu.percentage}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Award size={28} />
            Extra Curricular Activities
          </h3>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h4 className="text-xl font-bold mb-2">
                  {extraCurricular.title}, {extraCurricular.organization}
                </h4>
                <div className="flex items-center gap-2 text-blue-100">
                  <Calendar size={16} />
                  {extraCurricular.period}
                </div>
              </div>
            </div>
            <p className="text-blue-50 leading-relaxed">{extraCurricular.achievement}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
