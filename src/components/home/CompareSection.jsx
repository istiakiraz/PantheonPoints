import { useState } from "react";
import SantoriniImage from "@/assets/img/Santorini_image.png";
import CompareLogos from "@/assets/img/compare.png";
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "../ui/shadcn-io/marquee";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const pointsOptions = [
  { value: 10000, label: "10,000PTS" },
  { value: 20000, label: "20,000PTS" },
  { value: 30000, label: "30,000PTS" },
  { value: 40000, label: "40,000PTS" },
  { value: 50000, label: "50,000PTS" },
  { value: 60000, label: "60,000PTS" },
];

function CompareSection() {
  const [selectedPoints, setSelectedPoints] = useState(40000);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div>
        {/* Header */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal text-sm font-semibold tracking-widest uppercase mb-4 block">
              REAL TIME COMPARE
            </span>
            <h2 className="text-3xl xl:w-6/12 w-10/12 lg:w-8/12 mx-auto sm:text-4xl lg:text-5xl font-medium text-primary leading-tight">
              What Can Your Points Actually Book?
            </h2>
          </div>
        </div>

        {/* Points Slider */}
        <div className="relative my-20 lg:my-24 flex items-center justify-center">
          {/* Line */}
          <div className="absolute left-0 right-0 h-px bg-teal" />

          {/* Points Options */}
          {/* <div className="flex justify-between items-center relative overflow-x-auto scrollbar-hide w-full">
            {pointsOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedPoints(option.value)}
                className={`px-4 py-2 text-[32px] font-medium font-sans whitespace-nowrap transition-all border border-teal ${
                  selectedPoints === option.value
                    ? "bg-teal text-white"
                    : "bg-white text-primary hover:bg-gray-50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div> */}

          <div className="flex size-full items-center justify-center">
            <Marquee>
              <MarqueeFade side="left" />
              <MarqueeFade side="right" />
              <MarqueeContent>
                {pointsOptions.map((option, index) => (
                  <MarqueeItem key={index} className="mx-10 lg:mx-28">
                    <button
                      key={option.value}
                      onClick={() => setSelectedPoints(option.value)}
                      className={`px-4 py-2 text-xl md:text-[32px] font-medium font-sans whitespace-nowrap transition-all border border-teal ${
                        selectedPoints === option.value
                          ? "bg-teal text-white"
                          : "bg-white text-primary hover:bg-gray-50"
                      }`}
                    >
                      {option.label}
                    </button>
                  </MarqueeItem>
                ))}
              </MarqueeContent>
            </Marquee>
          </div>
        </div>

        {/* Comparison Card */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row overflow-hidden shadow-xl">
            {/* Left Image */}
            <div className="w-full lg:flex-3">
              <img
                src={SantoriniImage}
                alt="Santorini, Greece"
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="w-full lg:flex-3 bg-primary p-8 lg:p-[90px] flex flex-col">
              <div className="mb-36" >
                <h3 className="text-2xl lg:text-3xl font-medium text-white mb-4">
                Daniel's luxury safari
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4 ">
                Flying Cathay Pacific first class to Johannesburg via Hong Kong, complete with caviar and champagne service. Strategic transfer: 140,000 points.
              </p>
              <Button
             asChild
              className="bg-teal hover:bg-teal/90 text-white px-8 py-3 text-sm font-semibold rounded uppercase tracking-wider"
              ><Link to="/signup" >Sign Up to Start Searching</Link></Button>
              </div>

              <div className="mt-auto">
                {/* Comparison Box */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
                  {/* Pantheon Points */}
                  <div className="bg-teal px-6 py-4 text-center flex-1">
                    <p className="text-white text-xl md:text-2xl mb-1">Pentheon Points</p>
                    <p className="text-white text-xl lg:text-[32px] font-medium">
                      140,000 pts
                    </p>
                  </div>

                  {/* VS */}
                  <div className="w-[50px] md:w-[100px] h-[50px] md:h-[100px] rounded-full bg-white flex items-center justify-center shrink-0">
                    <span className="text-teal font-medium text-xl md:text-[42px]">
                      VS
                    </span>
                  </div>

                  {/* Retail Price */}
                  <div className="bg-teal px-6 py-4 text-center flex-1">
                    <p className="text-white text-xl md:text-2xl mb-1">Retail Price</p>
                    <p className="text-white text-xl lg:text-[32px] font-medium">
                      $19,937
                    </p>
                  </div>
                </div>

                {/* Partner Logos */}
                <div className="bg-white p-4">
                  <img
                    src={CompareLogos}
                    alt="American Express Membership Rewards to Cathay Pacific"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompareSection;
