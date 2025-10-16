import React, { useState, useEffect } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioAPI } from '../services/api';
import { experience as mockExperience } from '../data/mock';

const Experience = () => {
  const [experience, setExperience] = useState(mockExperience);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const data = await portfolioAPI.getExperience();
        setExperience(data);
      } catch (error) {
        console.error('Error fetching experience:', error);
        // Keep using mock data if API fails
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, []);

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Cargando experiencia...</div>
      </section>
    );
  }
  return (
    <section id="experience" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experiencia Profesional
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Un recorrido de crecimiento constante en el mundo de las ventas
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-slate-700"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-orange-500 rounded-full items-center justify-center z-10 shadow-lg shadow-orange-500/50">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>

                {/* Content Card */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <Card className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <CardTitle className="text-2xl font-bold text-white mb-2">
                            {exp.position}
                          </CardTitle>
                          <h3 className="text-xl text-orange-400 font-semibold mb-2">
                            {exp.company}
                          </h3>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                          {exp.period}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-orange-500" />
                          {exp.location}
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div>
                        <h4 className="text-white font-semibold mb-3 flex items-center">
                          <CheckCircle2 className="w-5 h-5 mr-2 text-orange-500" />
                          Logros Destacados
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-slate-300 flex items-start">
                              <span className="text-orange-500 mr-2 mt-1">▸</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-white font-semibold mb-3">Herramientas</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="bg-slate-800 text-orange-400 border border-orange-500/30"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;