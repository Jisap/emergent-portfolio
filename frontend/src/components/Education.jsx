import React, { useState, useEffect } from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioAPI } from '../services/api';
import { education as mockEducation, certifications as mockCertifications } from '../data/mock';

const Education = () => {
  const [education, setEducation] = useState(mockEducation);
  const [certifications, setCertifications] = useState(mockCertifications);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const data = await portfolioAPI.getEducation();
        setEducation(data.education);
        setCertifications(data.certifications);
      } catch (error) {
        console.error('Error fetching education:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  if (loading) {
    return (
      <section id="education" className="py-20 bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Cargando formación...</div>
      </section>
    );
  }

  return (
    <section id="education" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Formación Académica
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Educación y certificaciones que respaldan mi experiencia profesional
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
                <GraduationCap className="w-6 h-6 text-orange-500" />
              </div>
              Educación
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <Card key={edu.id} className="bg-slate-800 border-slate-700 hover:border-orange-500/50 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-white text-xl">{edu.degree}</CardTitle>
                    <p className="text-orange-400 font-semibold">{edu.institution}</p>
                    <p className="text-slate-400 text-sm">{edu.period}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
                <Award className="w-6 h-6 text-orange-500" />
              </div>
              Certificaciones
            </h3>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start">
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 mr-3 mt-1 flex-shrink-0">
                        <Award className="w-3 h-3" />
                      </Badge>
                      <span className="text-slate-300">{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;