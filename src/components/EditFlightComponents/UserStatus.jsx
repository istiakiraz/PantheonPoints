import React from 'react';
import { Trophy, TrendingUp, Calendar, Plane } from 'lucide-react';

export default function UserStatus() {
  const stats = [
    {
      label: "Status",
      value: "Apollo",
      icon: <Trophy className="w-4 h-4 text-gray-400" />,
    },
    {
      label: "Points",
      value: "45,897",
      icon: <TrendingUp className="w-4 h-4 text-gray-400" />,
    },
    {
      label: "Upcoming",
      value: "2 trips",
      icon: <Calendar className="w-4 h-4 text-gray-400" />,
    },
    {
      label: "This Year",
      value: "12 flights",
      icon: <Plane className="w-4 h-4 text-gray-400" />,
    },
  ];

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto py-12 px-4">
      {/* Welcome Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-semibold text-primary">Welcome back, Sarah</h1>
        <p className="text-gray-400 text-sm mt-2">You have 45,820 points available</p>
      </div>

      {/* Stats Bar */}
      <div className="bg-gray-100 rounded-2xl p-6 border border-gray-100 ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                {stat.icon}
                <span className="text-gray-400 text-[11px] font-medium uppercase tracking-tight">
                  {stat.label}
                </span>
              </div>
              <span className="text-[#003061] font-bold text-sm ml-6">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}