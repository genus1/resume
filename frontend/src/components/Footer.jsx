import React from 'react';
import { Separator } from './ui/separator';
import { ExternalLink, Mail, Linkedin, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const projects = [
    { name: 'HlyGrail Algorithm', href: 'https://hlygrail.com' },
    { name: 'MyCryptoPatent', href: 'https://mycryptopatent.com' },
    { name: 'Blockchain IPF', href: 'https://blockchainipf.com' },
    { name: 'Genus Enterprises', href: 'https://genusenterprises.com' }
  ];

  const socialLinks = [
    {
      name: 'Email',
      href: 'mailto:commit4success@gmail.com',
      icon: Mail
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/genus1',
      icon: Linkedin
    },
    {
      name: 'Website',
      href: 'https://genusenterprises.com',
      icon: Globe
    }
  ];

  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Roger Johnsrud</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Visionary technologist with 50 years of programming expertise and inventor of the revolutionary 
              HlyGrail algorithm. Pioneering blockchain innovation and AI-driven solutions for the future of digital asset management.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : '_self'}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                    aria-label={link.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-lg font-semibold mb-4">My Projects</h4>
            <ul className="space-y-3">
              {projects.map((project, index) => (
                <li key={index}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                  >
                    {project.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Roger Johnsrud. All rights reserved.
          </div>
          
          <div className="text-gray-400 text-sm">
            <span className="mr-4">HlyGrail Algorithm Patent Holder</span>
            <span>Genus Enterprises Founder</span>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="text-center text-gray-400 text-sm">
            <p className="mb-2">
              <strong>HlyGrail Algorithm:</strong> Free for personal use • Commercial licensing required
            </p>
            <p>
              Seeking partnerships to scale revolutionary blockchain and AI technologies globally
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;