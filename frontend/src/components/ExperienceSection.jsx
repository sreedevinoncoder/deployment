import React, { useState, useEffect, useRef } from "react";
import { Calendar, MapPin, Award, ChevronRight } from "lucide-react";
import { useExperience } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import SkeletonLoader from "./SkeletonLoader";

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedExperience, setExpandedExperience] = useState(null);
  const sectionRef = useRef(null);
  
  const { loading, error, data: workExperience } = useExperience();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleExpanded = (id) => {
    setExpandedExperience(expandedExperience === id ? null : id);
  };

  // Additional experience data (static for now)
  const additionalExperience = [
    {
      title: "Sub-Editor / Content Writer",
      company: "Janam TV",
      year: "2018",
      description: "Editing, content quality control, team mentoring"
    },
    {
      title: "Logger (Assistant Story Editor)",
      company: "Endemol Shine",
      year: "2018",
      description: "Editorial operations for Bigg Boss Malayalam"
    },
    {
      title: "Division Manager",
      company: "Twizy Publishers",
      year: "2018",
      description: "Team training strategies & performance improvement"
    },
    {
      title: "Practitioner",
      company: "IBM Daksh",
      year: "2013-2014",
      description: "Customer relationship management, complaint resolution, data analysis"
    }
  ];

  if (loading) {
    return (
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SkeletonLoader type="experience" count={4} />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <ErrorMessage error={error} />
        </div>
      </section>
    );
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Professional{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Over 12 years of progressive leadership experience across diverse industries, 
            consistently delivering exceptional results and driving organizational growth.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-indigo-600"></div>

          {/* Main Experience Items */}
          <div className="space-y-12">
            {workExperience.map((experience, index) => (
              <div
                key={experience.id}
                className={`relative transition-all duration-1000 delay-${index * 200} ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full shadow-lg border-4 border-white"></div>
                
                {/* Experience Card */}
                <div className="ml-20">
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">{experience.title}</h3>
                        <h4 className="text-xl text-blue-600 font-semibold mb-4">{experience.company}</h4>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{experience.duration}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{experience.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => toggleExpanded(experience.id)}
                        className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                      >
                        <span>{expandedExperience === experience.id ? 'Show Less' : 'Show More'}</span>
                        <ChevronRight 
                          className={`w-4 h-4 transition-transform duration-300 ${
                            expandedExperience === experience.id ? 'rotate-90' : ''
                          }`} 
                        />
                      </button>
                    </div>

                    {/* Achievements */}
                    <div className={`transition-all duration-500 overflow-hidden ${
                      expandedExperience === experience.id ? 'max-h-96 opacity-100' : 'max-h-32 opacity-70'
                    }`}>
                      <div className="space-y-3">
                        {experience.achievements.slice(0, expandedExperience === experience.id ? undefined : 2).map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-start space-x-3">
                            <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700 leading-relaxed">{achievement}</span>
                          </div>
                        ))}
                        
                        {expandedExperience !== experience.id && experience.achievements.length > 2 && (
                          <div className="text-blue-600 text-sm font-medium">
                            +{experience.achievements.length - 2} more achievements
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Experience */}
        <div className={`mt-20 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Additional Experience</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {additionalExperience.map((experience, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${900 + index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-slate-800">{experience.title}</h4>
                  <span className="text-sm text-blue-600 font-medium">{experience.year}</span>
                </div>
                <h5 className="text-blue-600 font-medium mb-2">{experience.company}</h5>
                <p className="text-slate-600 text-sm">{experience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;