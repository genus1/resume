import React from 'react';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Code2, Blocks, Bot, Globe, TrendingUp, Shield } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'blue',
      skills: [
        { name: 'Binary & Assembly', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'Bitcoin Script', level: 92 },
        { name: 'AI Scripting', level: 85 }
      ]
    },
    {
      title: 'Blockchain Technology',
      icon: Blocks,
      color: 'green',
      skills: [
        { name: 'HlyGrail Algorithm', level: 100 },
        { name: 'OP_RETURN Transactions', level: 95 },
        { name: 'IPFS Integration', level: 90 },
        { name: 'Smart Contracts', level: 88 },
        { name: 'Crypto Patents', level: 98 }
      ]
    },
    {
      title: 'AI & Modern Tech',
      icon: Bot,
      color: 'purple',
      skills: [
        { name: 'GPTs Development', level: 85 },
        { name: 'Gems Creation', level: 82 },
        { name: 'AI Marketing Systems', level: 88 },
        { name: 'Machine Learning', level: 80 },
        { name: 'Automation', level: 92 }
      ]
    },
    {
      title: 'Web Development',
      icon: Globe,
      color: 'orange',
      skills: [
        { name: 'Frontend Development', level: 90 },
        { name: 'Backend Systems', level: 92 },
        { name: 'Database Design', level: 88 },
        { name: 'API Development', level: 90 },
        { name: 'System Architecture', level: 95 }
      ]
    },
    {
      title: 'Marketing Systems',
      icon: TrendingUp,
      color: 'pink',
      skills: [
        { name: 'Blockchain Marketing', level: 95 },
        { name: 'Crypto Payment Systems', level: 92 },
        { name: 'Distribution Networks', level: 90 },
        { name: 'Automated Payouts', level: 88 },
        { name: 'Marketing Matrices', level: 92 }
      ]
    },
    {
      title: 'Innovation & Patents',
      icon: Shield,
      color: 'red',
      skills: [
        { name: 'Patent Development', level: 98 },
        { name: 'IP Protection', level: 95 },
        { name: 'Algorithm Design', level: 100 },
        { name: 'Licensing Strategy', level: 90 },
        { name: 'Technology Research', level: 95 }
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'border-blue-600 text-blue-600',
      green: 'border-green-600 text-green-600',
      purple: 'border-purple-600 text-purple-600',
      orange: 'border-orange-600 text-orange-600',
      pink: 'border-pink-600 text-pink-600',
      red: 'border-red-600 text-red-600'
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Five decades of mastering technologies from the foundational to the futuristic, 
            with deep expertise in blockchain innovation and AI-driven solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg border-2 ${getColorClasses(category.color)}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                          <span className="text-sm text-gray-500">{skill.level}%</span>
                        </div>
                        <Progress 
                          value={skill.level} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Key Achievement Highlight */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Signature Innovation: HlyGrail Algorithm
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                My groundbreaking HlyGrail algorithm enables proof of ownership for any digital asset 
                in a single 40-byte OP_RETURN transaction on the Bitcoin blockchain. This innovation 
                predates Ethereum smart contracts and provides unprecedented efficiency for IP protection 
                and digital asset verification.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;