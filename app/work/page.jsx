"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "Full Stack Application",
    title: "SafeStreets",
    description:
      "SafeStreets is an app that allows users to receive safer directions. SafeStreets allows the user to choose between three routes (Good, Ok, Bad).",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/thumb1.png",
    live: "https://devpost.com/software/safeside",
    github: "https://github.com/sailanka02",
  },
  {
    num: "02",
    category: "Full Stack Application",
    title: "SafeBet",
    description:
      "SafeBet is an app which targets college students and potential investors and developers to invest in an idea from day one in exchange for a share of the business by either offering services or money.",
    stack: [{ name: "Next.js" }, { name: "Tailwind.css" }, { name: "Node.js" }],
    image: "/assets/work/safebet.png",
    live: "https://devpost.com/software/safebet-txnsqh",
    github: "https://github.com/sailanka02/SafeBet",
  },
  {
    num: "03",
    category: "Data/ML Application",
    title: "AI Stock Bot",
    description:
      "Developed an AI-driven stock trading bot that automatically analyzes market trends and executes trades based on predictive models. Technologies used include Python, Machine Learning algorithms, and API integration for real-time data analysis.",
    stack: [
      { name: "Python" },
      { name: "Machine Learning" },
      { name: "REST APIs" },
    ],
    image: "/assets/work/stockbot.png",
    live: "https://github.com/sailanka02/AIStockBot",
    github: "https://github.com/sailanka02/AIStockBot",
  },
  {
    num: "04",
    category: "Full Stack Application",
    title: "Portfolio Website",
    description:
      "Developed and deployed a portfolio website using React.js and Next.js to display my experiences and projects. Designed and implemented interactive UI components, delivering a seamless user experience across devices and screen sizes.",
    stack: [{ name: "Next.js" }, { name: "Tailwind.css" }],
    image: "/assets/work/portpic.png",
    live: "https://saiprashanthlanka.com",
    github: "https://github.com/sailanka02/portfolio",
  },
  {
    num: "05",
    category: "Full Stack Application",
    title: "WellMed File Watcher",
    description:
      "Developed a file-sharing application using ASP.NET for internal team use to increase efficiency. Allowed users with permissions to force file sharing without a Control-M request. Screenshot not available as it is a private internal application.",
    stack: [{ name: "ASP.NET" }, { name: "C#" }],
    image: "/assets/work/wellmed.png",
    live: "https://github.com/sailanka02/WellMedFileWatcher",
    github: "https://github.com/sailanka02/WellMedFileWatcher",
  },
];

const Work = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    // get current slide index
    const currentIndex = swiper.activeIndex;
    // update project state based on current slide index
    setProject(projects[currentIndex]);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <h1 className="sr-only">Work</h1>
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">
              {/* outline num */}
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              {/* project title */}
              <h2 className="text-[42px] font-bold leading-none text-white capitalize">
                {project.title}
              </h2>
              {/* project category */}
              <h3 className="text-[20px] font-bold leading-none text-white capitalize">
                {project.category}
              </h3>
              {/* project description */}
              <p className="text-white/60">{project.description}</p>
              {/* stack */}
              <ul className="flex gap-4">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-xl text-accent">
                      {item.name}
                      {/* remove the last comma */}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>
              {/* border */}
              <div className="border border-white/20"></div>
              {/* buttons */}
              <TooltipProvider delayDuration={100}>
                <div className="flex items-center gap-4">
                  {/* live project button */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live project"
                        className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group"
                      >
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-accent" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Live project</p>
                    </TooltipContent>
                  </Tooltip>
                  {/* github project button */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub repository"
                        className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group"
                      >
                        <BsGithub className="text-white text-3xl group-hover:text-accent" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>GitHub repository</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px] mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index} className="w-full">
                    <div className="h-[460px] relative group flex justify-center items-center bg-pink-50/20">
                      {/* overlay */}
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                      {/* image */}
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          fill
                          className="object-cover"
                          alt={`${project.title} screenshot`}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              {/* slider buttons */}
              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-start"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
