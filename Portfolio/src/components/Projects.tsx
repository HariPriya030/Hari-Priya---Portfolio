import { useState } from 'react';
import { ExternalLink, Github, Satellite, Cloud } from 'lucide-react';

const projects = [
  {
    title: 'Wildfire Detection and Monitoring',
    subtitle: 'Using Satellite Imagery',
    description: 'A wildfire detection project using satellite imagery and machine learning involves analyzing satellite images with algorithms to spot early signs of wildfires. Machine learning models, such as CNNs, are trained to detect patterns like smoke or fire. This approach enables real-time or near-real-time detection, allowing for quicker response and better monitoring of remote areas.',
    technologies: ['Python', 'Machine Learning', 'CNN', 'Satellite Imagery'],
    icon: Satellite,
    gradient: 'from-orange-500 to-red-500',
    bgGradient: 'from-orange-50 to-red-50'
  },
  {
    title: 'Live Rainfall Prediction',
    subtitle: 'Across the World Through API',
    description: 'Developed a real-time weather forecasting dashboard using Python and OpenWeatherMap API. The system displays live temperature, rainfall, and weather conditions for any city and provides AI-based suggestions for safety and clothing. It includes flood alerts with nearby dam info, mood-based visuals, voice summaries, and a temperature trend chart—helping users stay informed and prepared for changing weather.',
    technologies: ['Python', 'OpenWeatherMap API', 'Data Visualization', 'Real-time Data'],
    icon: Cloud,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50'
  }
];

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 200}ms` }}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="relative p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-slate-900">
                    {project.title}
                  </h3>
                  <p className={`text-lg bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent font-semibold mb-4`}>
                    {project.subtitle}
                  </p>

                  <p className="text-slate-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium group-hover:bg-white transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={`flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${hoveredProject === idx ? 'animate-fade-in-up' : ''}`}>
                    <button className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg hover:shadow-lg transition-all duration-300`}>
                      <ExternalLink className="w-4 h-4" />
                      View Demo
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-all duration-300">
                      <Github className="w-4 h-4" />
                      Code
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
