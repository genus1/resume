import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Award, Shield, Database, TrendingUp, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'HlyGrail Algorithm',
      description: 'Revolutionary blockchain algorithm for proving ownership of digital assets in a single 40-byte Bitcoin transaction. Crypto-patented in January 2016, predating Ethereum smart contracts.',
      url: 'https://hlygrail.com',
      icon: Award,
      featured: true,
      color: 'blue',
      technologies: ['Bitcoin Script', 'OP_RETURN', 'Blockchain', 'Cryptography'],
      achievements: [
        'First-of-its-kind 40-byte ownership proof',
        'Predates Ethereum smart contracts',
        'Crypto-patented on Bitcoin blockchain',
        'Widespread industry adoption'
      ]
    },
    {
      title: 'MyCryptoPatent',
      description: 'Application for creating Intellectual Property Files (IPF) with HlyGrail-verified ownership. Supports private patents, IDs, medical records, and media with provable Bitcoin blockchain verification.',
      url: 'https://mycryptopatent.com',
      icon: Shield,
      featured: true,
      color: 'green',
      technologies: ['Python', 'Bitcoin', 'IPFS', 'Cryptography'],
      achievements: [
        'IPF file generation since 2016',
        'Private patent system',
        'Medical record protection',
        'Provable ownership verification'
      ]
    },
    {
      title: 'Blockchain IPF',
      description: 'Comprehensive showcase of IPF patents, potential usages, and new implementations. Demonstrates the versatility and applications of the HlyGrail algorithm across various industries.',
      url: 'https://blockchainipf.com',
      icon: Database,
      featured: true,
      color: 'purple',
      technologies: ['Web Development', 'Blockchain', 'Documentation'],
      achievements: [
        'IPF patent documentation',
        'Implementation examples',
        'Industry use cases',
        'Technical specifications'
      ]
    },
    {
      title: 'AI-Driven Marketing System',
      description: 'Next-generation blockchain marketing platform enabling crypto payments to companies with instant marketer payouts. Powered by GPTs and Gems with automated IPF HlyGrail patents.',
      url: '#',
      icon: TrendingUp,
      featured: false,
      color: 'orange',
      technologies: ['AI/GPT', 'Blockchain', 'Marketing Automation', 'Crypto Payments'],
      achievements: [
        'Instant crypto transactions',
        'Automated marketer payouts',
        'GPT-powered automation',
        'Marketing matrix system'
      ]
    },
    {
      title: 'Genus Marketing Platform',
      description: 'Established marketing system with large distributor base, enabling Bitcoin payments and payouts with full blockchain verification. Built before modern e-commerce platforms.',
      url: '#',
      icon: Zap,
      featured: false,
      color: 'red',
      technologies: ['Bitcoin Payments', 'Marketing Systems', 'Distributor Networks'],
      achievements: [
        'Large distributor network',
        'Bitcoin payment integration',
        'Provable payout system',
        'Pre-modern e-commerce innovation'
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: 'from-blue-50 to-blue-100',
        border: 'border-blue-200',
        icon: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700'
      },
      green: {
        bg: 'from-green-50 to-green-100',
        border: 'border-green-200',
        icon: 'text-green-600',
        button: 'bg-green-600 hover:bg-green-700'
      },
      purple: {
        bg: 'from-purple-50 to-purple-100',
        border: 'border-purple-200',
        icon: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700'
      },
      orange: {
        bg: 'from-orange-50 to-orange-100',
        border: 'border-orange-200',
        icon: 'text-orange-600',
        button: 'bg-orange-600 hover:bg-orange-700'
      },
      red: {
        bg: 'from-red-50 to-red-100',
        border: 'border-red-200',
        icon: 'text-red-600',
        button: 'bg-red-600 hover:bg-red-700'
      }
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Innovation Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Groundbreaking projects that have shaped blockchain technology and digital asset management, 
            from the revolutionary HlyGrail algorithm to cutting-edge AI marketing systems.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Featured Innovations</h3>
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.filter(project => project.featured).map((project, index) => {
              const IconComponent = project.icon;
              const colorClasses = getColorClasses(project.color);
              
              return (
                <Card key={index} className={`hover:shadow-xl transition-all duration-300 border-2 ${colorClasses.border} bg-gradient-to-br ${colorClasses.bg}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-white shadow-sm`}>
                        <IconComponent className={`h-8 w-8 ${colorClasses.icon}`} />
                      </div>
                      {project.url !== '#' && (
                        <Button 
                          size="sm" 
                          className={`${colorClasses.button} text-white`}
                          onClick={() => window.open(project.url, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Visit Site
                        </Button>
                      )}
                    </div>

                    <h4 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h4>
                    <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span 
                            key={techIndex} 
                            className="px-2 py-1 bg-white text-gray-700 text-xs font-medium rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Achievements */}
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Key Features:</h5>
                      <ul className="space-y-1">
                        {project.achievements.slice(0, 3).map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-center gap-2 text-sm text-gray-700">
                            <div className={`w-1.5 h-1.5 rounded-full ${colorClasses.icon.replace('text-', 'bg-')}`}></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Current Development</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.filter(project => !project.featured).map((project, index) => {
              const IconComponent = project.icon;
              const colorClasses = getColorClasses(project.color);
              
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${colorClasses.border} border-2`}>
                        <IconComponent className={`h-6 w-6 ${colorClasses.icon}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h4>
                        <p className="text-gray-700 mb-4">{project.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex} 
                              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Ready to License HlyGrail Technology?
              </h3>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                The HlyGrail algorithm is free for personal use but requires licensing for commercial applications. 
                Join industry leaders who are already leveraging this revolutionary blockchain technology.
              </p>
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Discuss Licensing Opportunities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;