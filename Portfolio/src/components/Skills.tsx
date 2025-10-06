import { useState } from 'react';

const skillCategories = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'HTML', 'CSS'],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    category: 'Data & Analytics',
    skills: ['SQL', 'PowerBI', 'Machine Learning'],
    gradient: 'from-cyan-500 to-teal-500'
  }
];

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>

        <div className="max-w-5xl mx-auto space-y-12">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <h3 className="text-2xl font-semibold text-slate-800 mb-6 text-center md:text-left">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className={`group relative px-6 py-3 bg-white rounded-full shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-110 cursor-pointer ${
                      hoveredSkill === skill ? 'scale-110' : ''
                    }`}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    <span className="relative text-slate-700 font-medium group-hover:text-slate-900">
                      {skill}
                    </span>
                    <div className={`absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r ${category.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              8+
            </div>
            <div className="text-slate-600">Technologies</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent mb-2">
              2+
            </div>
            <div className="text-slate-600">Projects Completed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent mb-2">
              6+
            </div>
            <div className="text-slate-600">Certifications</div>
          </div>
        </div>
      </div>
    </section>
  );
}
