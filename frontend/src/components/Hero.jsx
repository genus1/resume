import React from 'react';
import { Button } from './ui/button';
import { ChevronDown, Award, Code, Cpu } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Innovation Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-400/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Award className="h-4 w-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">Inventor of HlyGrail Algorithm</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light mb-6 leading-tight animate-slide-up">
            <span className="block text-white">Roger</span>
            <span className="block text-blue-400 font-normal">Johnsrud</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-8 font-light animate-slide-up-delay">
            Visionary Technologist & Blockchain Pioneer
          </p>

          {/* Key Achievement */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8 animate-fade-in-delay">
            <p className="text-lg text-gray-200 leading-relaxed">
              <span className="font-semibold text-blue-400">50 years of programming expertise</span> from binary to AI scripting. 
              Inventor of the revolutionary <span className="font-semibold text-blue-400">HlyGrail algorithm</span>, 
              enabling proof of ownership for any digital asset in a single 40-byte Bitcoin transaction.
            </p>
          </div>

          {/* Tech Icons */}
          <div className="flex justify-center items-center gap-8 mb-10 animate-fade-in-delay-2">
            <div className="flex items-center gap-2 text-gray-300">
              <Code className="h-6 w-6 text-blue-400" />
              <span>50 Years Coding</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Cpu className="h-6 w-6 text-blue-400" />
              <span>Blockchain Pioneer</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Award className="h-6 w-6 text-blue-400" />
              <span>Patent Holder</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-delay-3">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
              onClick={() => scrollToSection('projects')}
            >
              View HlyGrail Innovation
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 text-lg"
              onClick={() => scrollToSection('about')}
            >
              Learn My Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
};

export default Hero;