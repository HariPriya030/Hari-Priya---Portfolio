import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Data Analyst Intern',
    company: 'Internship Studio',
    period: '08/2024 – 09/2024',
    description: 'Gained foundational knowledge in Excel, Power BI, SQL, and Python through academic projects and self-learning. Developed skills in data analysis, visualization, database management and enabling effective problem-solving and decision-making in data-driven tasks.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Cisco Virtual Internship',
    company: 'Cisco',
    period: '05/2024 – 07/2024',
    description: 'This project helps identify network bottlenecks, delays, and routing issues by mapping the journey of data packets in real-time. Useful for performance monitoring, troubleshooting, and educational purposes.',
    gradient: 'from-cyan-500 to-teal-500'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Professional Experience
        </h2>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500"></div>

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`relative mb-12 ${
                idx % 2 === 0 ? 'md:ml-0 md:mr-auto md:pr-12' : 'md:ml-auto md:mr-0 md:pl-12'
              } md:w-1/2 animate-fade-in-up`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <div className={`absolute left-6 md:${idx % 2 === 0 ? 'right-0' : 'left-0'} top-6 w-4 h-4 bg-gradient-to-r ${exp.gradient} rounded-full border-4 border-white shadow-lg z-10`}></div>

              <div className="ml-16 md:ml-0 bg-gradient-to-br from-white to-slate-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-cyan-600" />
                  <h3 className="text-xl font-semibold text-slate-800">{exp.title}</h3>
                </div>

                <div className="text-lg font-medium bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                  {exp.company}
                </div>

                <div className="flex items-center gap-2 text-slate-600 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{exp.period}</span>
                </div>

                <p className="text-slate-700 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
