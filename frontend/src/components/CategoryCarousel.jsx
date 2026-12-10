
import React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";

import Autoplay from "embla-carousel-autoplay";

import {
  Code2,
  Server,
  Database,
  Palette,
  Smartphone,
  BarChart3,
} from "lucide-react";

const categories = [
  { name: "Frontend Developer", icon: Code2 },
  { name: "Backend Developer", icon: Server },
  { name: "Data Science", icon: Database },
  { name: "Graphic Designer", icon: Palette },
  { name: "UI/UX Designer", icon: Smartphone },
  { name: "Data Analyst", icon: BarChart3 },
];

const CategoryCarousel = () => {
  return (
    <section className="bg-white pt-5 pb-10 px-4 sm:px-6 lg:px-8">

      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Explore Job Categories
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Discover opportunities that match your skills.
          </p>
        </div>

        {/* Auto Scrolling Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 1800,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-3">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <CarouselItem
                  key={category.name}
                  className="pl-3 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <div className="flex items-center gap-3 h-16 px-5 rounded-xl border border-gray-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200 cursor-pointer">

                    <span className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-indigo-600" />
                    </span>

                    <span className="text-sm font-semibold text-gray-700">
                      {category.name}
                    </span>

                  </div>
                </CarouselItem>
              );
            })}

          </CarouselContent>
        </Carousel>

      </div>
    </section>
  );
};

export default CategoryCarousel;
