import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Lightbulb, Wrench, Languages } from 'lucide-react';
import { portfolioAPI } from '../services/api';
import { skills as mockSkills } from '../data/mock';

const Skills = () => {
  const [skills, setSkills] = useState(mockSkills);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await portfolioAPI.getSkills();
        setSkills(data);
      } catch (error) {
        console.error('Error fetching skills:', error);
        // Keep using mock data if API fails
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <section id="skills" className="py-20 bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Cargando habilidades...</div>
      </section>
    );
  }
  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Habilidades & Competencias
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Combinación de habilidades técnicas y soft skills para ofrecer resultados excepcionales
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <Card className="bg-slate-800 border-slate-700 hover:border-orange-500/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-white text-xl">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
                  <Wrench className="w-6 h-6 text-orange-500" />
                </div>
                Habilidades Técnicas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {skills.technical.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-orange-400 text-sm font-semibold">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-slate-700" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Soft Skills */}
          <Card className="bg-slate-800 border-slate-700 hover:border-orange-500/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-white text-xl">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
                  <Lightbulb className="w-6 h-6 text-orange-500" />
                </div>
                Soft Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {skills.soft.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-orange-400 text-sm font-semibold">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-slate-700" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Languages */}
          <Card className="bg-slate-800 border-slate-700 hover:border-orange-500/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-white text-xl">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
                  <Languages className="w-6 h-6 text-orange-500" />
                </div>
                Idiomas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.languages.map((lang, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-slate-700 last:border-0">
                  <span className="text-slate-300 font-medium">{lang.name}</span>
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                    {lang.level}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;