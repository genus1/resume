import React from 'react';
import { Card, CardContent } from './ui/card';
import { Calendar, MapPin, GraduationCap, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Five decades of innovation in programming, from the earliest computer systems to cutting-edge AI and blockchain technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Story Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900 flex items-center gap-3">
                <Lightbulb className="h-6 w-6 text-blue-600" />
                Innovation Pioneer
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                With 50 years of programming expertise spanning from binary and assembly language to modern AI scripting, 
                I've witnessed and contributed to the entire evolution of computing technology.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                In January 2016, I invented and crypto-patented the <strong className="text-blue-600">HlyGrail algorithm</strong> on 
                the Bitcoin blockchain - a revolutionary method for proving ownership of any digital asset in a single 40-byte 
                OP_RETURN transaction, predating Ethereum smart contracts.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">Genus Enterprises Journey</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Founded Genus Enterprises in 1988 to develop marketing systems for the internet before websites and search 
                engines existed. The company has evolved to focus on blockchain platforms and AI-driven marketing solutions, 
                always staying ahead of technological curves.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Currently developing AI-powered blockchain marketing systems using GPTs and Gems, combining my decades of 
                experience with cutting-edge technologies to create revolutionary solutions for digital asset management and automated transactions.
              </p>
            </div>
          </div>

          {/* Key Facts Cards */}
          <div className="space-y-6">
            <Card className="border-l-4 border-l-blue-600">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Calendar className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
                    <p className="text-gray-700">50+ years in programming and technology innovation</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-600">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                    <p className="text-gray-700">Henderson, Nevada</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-600">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <GraduationCap className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
                    <div className="space-y-1">
                      <p className="text-gray-700 font-medium">MS Electronic & Electrical Engineering</p>
                      <p className="text-gray-600 text-sm">Monterey Postgraduate School, 1982</p>
                      <p className="text-gray-700 font-medium">BS Electronic & Electrical Engineering</p>
                      <p className="text-gray-600 text-sm">University of Washington, 1974</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-amber-600">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Lightbulb className="h-6 w-6 text-amber-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Innovation</h4>
                    <p className="text-gray-700">HlyGrail Algorithm - Revolutionary blockchain IP protection</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;