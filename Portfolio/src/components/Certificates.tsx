import { Award, ExternalLink } from 'lucide-react';

const certificates = [
  { name: 'NPTEL - Java Programming', issuer: 'NPTEL', gradient: 'from-blue-500 to-blue-600' },
  { name: 'PowerBI For Business Intelligence', issuer: 'Microsoft', gradient: 'from-cyan-500 to-cyan-600' },
  { name: 'Data Analytics Internship', issuer: 'Internship Studio', gradient: 'from-teal-500 to-teal-600' },
  { name: 'Machine Learning Using Python', issuer: 'Online Course', gradient: 'from-green-500 to-green-600' },
  { name: 'Cisco Virtual Internship', issuer: 'Cisco', gradient: 'from-blue-600 to-cyan-600' },
  { name: 'NPTEL - Database Management System', issuer: 'NPTEL', gradient: 'from-cyan-600 to-teal-600' }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Certificates & Achievements
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${cert.gradient} rounded-lg flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <Award className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-slate-900 line-clamp-2">
                {cert.name}
              </h3>

              <p className="text-slate-600 text-sm mb-4">{cert.issuer}</p>

              <div className="flex items-center gap-2 text-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-sm font-medium">View Certificate</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
