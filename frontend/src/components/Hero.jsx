import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Mail, Phone, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioAPI } from '../services/api';
import { personalInfo as mockPersonalInfo } from '../data/mock';

const Hero = () => {
  const [personalInfo, setPersonalInfo] = useState(mockPersonalInfo);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await portfolioAPI.getProfile();
        setPersonalInfo(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
        // Keep using mock data if API fails
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="hero" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20 flex items-center justify-center">
        <div className="text-white text-xl">Cargando...</div>
      </section>
    );
  }

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider bg-orange-500/10 px-4 py-2 rounded-full">
                  Sales Professional
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                {personalInfo.name}
              </h1>
              <h2 className="text-2xl md:text-3xl text-orange-400 font-semibold">
                {personalInfo.title}
              </h2>
            </div>

            <p className="text-slate-300 text-lg leading-relaxed">
              {personalInfo.summary}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-slate-400">
                <MapPin className="w-5 h-5 mr-3 text-orange-500" />
                {personalInfo.location}
              </div>
              <div className="flex items-center text-slate-400">
                <Mail className="w-5 h-5 mr-3 text-orange-500" />
                {personalInfo.email}
              </div>
              <div className="flex items-center text-slate-400">
                <Phone className="w-5 h-5 mr-3 text-orange-500" />
                {personalInfo.phone}
              </div>
              <div className="flex items-center text-slate-400">
                <Linkedin className="w-5 h-5 mr-3 text-orange-500" />
                {personalInfo.linkedin}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection('experience')}
                className="bg-orange-500 hover:bg-orange-600 text-white group"
              >
                Ver Experiencia
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                Contactar Ahora
              </Button>
            </div>
          </div>

          {/* Right Content - Photo */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl"></div>
              
              {/* Photo Container */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-full h-auto object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center pb-12">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-orange-500 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;