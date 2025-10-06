import { Code2, Lightbulb, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 shadow-lg mb-12 transform hover:scale-[1.02] transition-all duration-300">
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Hard-working and detail-oriented computer science graduate with proficiency in programming languages including Python, Java, JavaScript, and SQL. Passionate about learning and excelling in full-stack development and data analysis roles.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Seeking an opportunity to apply my technical skills, problem-solving abilities, and dedication to contribute to innovative projects and grow within a dynamic organization.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Full-Stack Developer</h3>
              <p className="text-slate-600">Building responsive web applications with modern technologies</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-cyan-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Data Analyst</h3>
              <p className="text-slate-600">Transforming data into actionable insights</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Problem Solver</h3>
              <p className="text-slate-600">Innovative solutions for complex challenges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
