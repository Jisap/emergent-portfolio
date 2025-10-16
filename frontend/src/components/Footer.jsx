import React from 'react';
import { Mail, Linkedin, Phone } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-orange-500 mb-4">MG</div>
            <p className="text-slate-400">
              Sales Assistant profesional comprometida con la excelencia y resultados excepcionales.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#experience" className="text-slate-400 hover:text-orange-500 transition-colors">
                  Experiencia
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-400 hover:text-orange-500 transition-colors">
                  Habilidades
                </a>
              </li>
              <li>
                <a href="#achievements" className="text-slate-400 hover:text-orange-500 transition-colors">
                  Logros
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-slate-400 hover:text-orange-500 transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-orange-500 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
                <Mail className="w-5 h-5 mr-2" />
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
                <Phone className="w-5 h-5 mr-2" />
                {personalInfo.phone}
              </a>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400">
            © {currentYear} {personalInfo.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;