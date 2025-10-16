import React, { useState, useEffect } from 'react';
import { Trophy, Target, Star, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { portfolioAPI } from '../services/api';
import { achievements as mockAchievements } from '../data/mock';

const iconMap = {
  trophy: Trophy,
  target: Target,
  star: Star,
  users: Users
};

const Achievements = () => {
  const [achievements, setAchievements] = useState(mockAchievements);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const data = await portfolioAPI.getAchievements();
        setAchievements(data);
      } catch (error) {
        console.error('Error fetching achievements:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  if (loading) {
    return (
      <section id="achievements" className="py-20 bg-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Cargando logros...</div>
      </section>
    );
  }

  return (
    <section id="achievements" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Logros Destacados
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Resultados medibles que demuestran mi compromiso con la excelencia
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement) => {
            const IconComponent = iconMap[achievement.icon];
            return (
              <Card
                key={achievement.id}
                className="bg-gradient-to-br from-slate-700 to-slate-800 border-slate-600 hover:border-orange-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-orange-500" />
                  </div>
                  <div className="text-4xl font-bold text-orange-400 mb-2">
                    {achievement.metric}
                  </div>
                  <h3 className="text-white font-semibold mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;