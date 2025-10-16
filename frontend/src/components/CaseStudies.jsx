import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { TrendingUp } from 'lucide-react';
import { portfolioAPI } from '../services/api';
import { caseStudies as mockCaseStudies } from '../data/mock';

const CaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState(mockCaseStudies);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const data = await portfolioAPI.getCaseStudies();
        setCaseStudies(data);
      } catch (error) {
        console.error('Error fetching case studies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);

  if (loading) {
    return (
      <section id="case-studies" className="py-20 bg-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Cargando casos de éxito...</div>
      </section>
    );
  }

  return (
    <section id="case-studies" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Casos de Éxito
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Proyectos reales que demuestran mi capacidad para generar resultados
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy) => (
            <Card
              key={caseStudy.id}
              className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-all duration-300 overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-white">{caseStudy.title}</h3>
                
                {/* Client */}
                <div className="flex items-center text-orange-400 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {caseStudy.client}
                </div>

                {/* Challenge */}
                <div>
                  <h4 className="text-slate-400 text-sm font-semibold mb-1">Desafío:</h4>
                  <p className="text-slate-300 text-sm">{caseStudy.challenge}</p>
                </div>

                {/* Solution */}
                <div>
                  <h4 className="text-slate-400 text-sm font-semibold mb-1">Solución:</h4>
                  <p className="text-slate-300 text-sm">{caseStudy.solution}</p>
                </div>

                {/* Result */}
                <div className="pt-4 border-t border-slate-600">
                  <h4 className="text-orange-400 font-semibold mb-1 text-sm">Resultado:</h4>
                  <p className="text-white font-semibold text-sm">{caseStudy.result}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;