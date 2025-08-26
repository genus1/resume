import React from 'react';
import { Card, CardContent } from './ui/card';
import { Building2, Calendar, MapPin, Trophy } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Founder & Lead Developer',
      company: 'Genus Enterprises',
      location: 'Henderson, NV',
      period: '1988 – Present',
      duration: '35+ years',
      type: 'current',
      achievements: [
        'Invented HlyGrail algorithm (crypto-patented January 2016 on Bitcoin blockchain)',
        'Developed mycryptopatent.com for creating IPF files with provable ownership',
        'Built marketing system with large distributor base enabling Bitcoin payments',
        'Currently developing blockchain-based marketing system with automated IPF HlyGrail patents',
        'Owns HlyGrail algorithm with widespread unlicensed adoption by industry leaders'
      ]
    },
    {
      title: 'Blockchain Developer',
      company: 'PPEC',
      location: 'Henderson, NV',
      period: '2015 – 2021',
      duration: '6 years',
      type: 'past',
      achievements: [
        'Advanced Bitcoin blockchain solutions and early cryptocurrency innovations',
        'Contributed to foundational blockchain development during critical growth period',
        'Specialized in OP_RETURN transactions and blockchain-based proof systems'
      ]
    },
    {
      title: 'Senior Engineer',
      company: 'Optima Industries',
      location: 'Torrance, CA',
      period: '1990 – 1994',
      duration: '4 years',
      type: 'past',
      achievements: [
        'Engineered the world\'s fastest drilling machine spindle for electronics',
        'Demonstrated pioneering technical innovation in precision engineering',
        'Applied advanced engineering principles to solve complex manufacturing challenges'
      ]
    }
  ];

  const getCardStyle = (type) => {
    if (type === 'current') {
      return 'border-l-4 border-l-blue-600 bg-blue-50/50';
    }
    return 'border-l-4 border-l-gray-300';
  };

  const getIconColor = (type) => {
    if (type === 'current') {
      return 'text-blue-600';
    }
    return 'text-gray-600';
  };

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A career spanning decades of innovation, from precision engineering to blockchain pioneering 
            and AI-driven marketing systems.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className={`${getCardStyle(exp.type)} hover:shadow-lg transition-shadow duration-300`}>
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Company Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Building2 className={`h-6 w-6 ${getIconColor(exp.type)}`} />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
                        <p className="text-lg text-gray-700 font-medium">{exp.company}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    {exp.type === 'current' && (
                      <div className="mt-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Current Position
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Achievements */}
                  <div className="lg:col-span-3">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Achievements</h4>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">{achievement}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Career Highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Years of Programming</div>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">1988</div>
              <div className="text-gray-600">Founded Genus Enterprises</div>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">2016</div>
              <div className="text-gray-600">HlyGrail Patent Filed</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;