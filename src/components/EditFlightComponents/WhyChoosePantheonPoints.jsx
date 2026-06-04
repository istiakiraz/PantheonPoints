import React from 'react';
import { Calendar, Plane, Share2 } from 'lucide-react';

export default function WhyChoosePantheonPoints() {
  const features = [
    {
      title: "Flexible Dates",
      description: "Avoid traveling on a specific date? View our flexible date calendar for the best redemption value.",
      icon: <Calendar className="w-6 h-6 text-white" />,
    },
    {
      title: "Smart Airport Selection",
      description: "We automatically check nearby airports to find you the best redemption value for your journey.",
      icon: <Plane className="w-6 h-6 text-white" />,
    },
    {
      title: "Premium Partners",
      description: "We partner with the best transfer partners for your credit card points to maximize value.",
      icon: <Share2 className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section className="w-11/12 2xl:w-9/12 mx-auto py-16 px-4">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-medium text-primary mb-3">
          Why Choose Pantheon Points
        </h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          We make it easy to find and book the best flight redemptions with your points
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-[#ebfdfc] rounded-2xl p-8 flex flex-col items-start text-left transition-transform hover:scale-[1.02] duration-300"
          >
            {/* Icon Container */}
            <div className="bg-[#009bb3] p-3 rounded-xl mb-8 shadow-sm">
              {feature.icon}
            </div>
            
            {/* Content */}
            <h3 className="text-lg font-semibold text-primary mb-4">
              {feature.title}
            </h3>
            <p className="text-[#2d5a84] text-xs leading-relaxed font-medium">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}