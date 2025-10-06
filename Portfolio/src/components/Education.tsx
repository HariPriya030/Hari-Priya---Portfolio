import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    degree: 'BE Computer Science and Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai',
    period: '2022 – 2026',
    grade: 'Current CGPA: 8.01',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    degree: 'Higher Secondary School',
    institution: 'SBOA Matric and Higher Secondary School',
    location: 'Chennai',
    period: '2020 – 2022',
    grade: 'HSC: 85% | SSLC: 72.2%',
    gradient: 'from-cyan-500 to-teal-500'
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Education
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="group bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${edu.gradient} rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>

                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-slate-900">
                    {edu.degree}
                  </h3>
                  <p className={`text-lg font-semibold bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent mb-2`}>
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap gap-4 text-slate-600 mb-3">
                    <span>{edu.location}</span>
                    <span>•</span>
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-cyan-600" />
                    <span className="text-slate-700 font-medium">{edu.grade}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
