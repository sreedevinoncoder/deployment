import React, { useState, useEffect, useRef } from "react";
import { Award, Users, Target, TrendingUp } from "lucide-react";
import { useProfile } from "../hooks/usePortfolioData";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import SkeletonLoader from "./SkeletonLoader";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const { loading, error, data: profileData } = useProfile();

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

  // Mock achievements data (can be moved to API later)
  const achievements = [
    {
      title: "Iron Pillar Award",
      year: "2021",
      organization: "Facile Info-Serv Pvt Ltd",
      description: "For impactful leadership and operations improvement"
    },
    {
      title: "Star Performer",
      year: "2019-2020",
      organization: "Uday Samudra Leisure Beach Hotel",
      description: "Achieved for 3 consecutive quarters"
    },
    {
      title: "Best Performer",
      year: "2015-2016",
      organization: "Previous Organization",
      description: "For operational excellence"
    },
    {
      title: "Best Leader",
      year: "2017",
      organization: "Previous Organization",
      description: "For outstanding leadership capabilities"
    }
  ];

  const highlights = [
    {
      icon: Users,
      title: "Team Leadership",
      description: "12+ years managing cross-functional teams and developing high-performing individuals"
    },
    {
      icon: Target,
      title: "Process Excellence", 
      description: "Expert in streamlining operations through SOP development and quality assurance"
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization",
      description: "Proven track record of improving productivity and reducing operational errors"
    },
    {
      icon: Award,
      title: "Recognition",
      description: "Multiple awards for leadership excellence and operational improvements"
    }
  ];

  if (loading) {
    return (
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SkeletonLoader type="text" />
            <SkeletonLoader type="card" count={4} />
          </div>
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
      id="about"
      ref={sectionRef}
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-blue-50 rounded-full opacity-50"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-indigo-50 rounded-full opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                About{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Me
                </span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              {profileData?.professional_summary || "Loading professional summary..."}
            </p>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">Key Achievements</h3>
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-4 transition-all duration-700 delay-${index * 100} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{achievement.title}</h4>
                    <p className="text-sm text-blue-600 font-medium">{achievement.organization} • {achievement.year}</p>
                    <p className="text-slate-600 mt-1">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Highlights */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="grid gap-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <highlight.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-800 mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Personal Touch */}
            <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {(profileData?.personal_info?.languages || ["English", "Hindi", "Tamil", "Malayalam"]).map((language, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-medium shadow-sm border border-gray-200"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;