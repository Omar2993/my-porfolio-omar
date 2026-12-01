"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { projects } from "../data/Projects";
import HoverCircle from "./HoverCircle";
import ScrollProgress from "./ScrollProgress";

import PageAnimation from "./PageAnimation";

const ProjectShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("projects");

      if (!section) return;

      const rect = section.getBoundingClientRect();

      const totalScroll = section.offsetHeight - window.innerHeight;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScroll);

      const percentage = totalScroll <= 0 ? 0 : (scrolled / totalScroll) * 100;

      setProgress(percentage);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeProject = projects[activeIndex];

  useEffect(() => {
    const items = document.querySelectorAll(".project-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));

            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="projects"
      className="
      mx-auto 
      px-4 
      sm:px-6 
      lg:px-8 
      py-16 
      sm:py-20
      "
    >
      <div
        className="
        flex 
        flex-col 
        lg:flex-row 
        lg:items-start 
        gap-12 
        lg:gap-20
        "
      >
        {/* LEFT STICKY */}

        <div
          className="
          hidden
          lg:block
          min-w-60 
          lg:w-2/5 
          lg:sticky 
          lg:top-35 
          lg:left-30 
          self-start 
          h-fit
          "
        >
          <h2
            className="
            text-2xl 
            sm:text-3xl 
            lg:text-4xl 
            font-bold 
            mb-3
            "
          >
            {activeProject.title}
          </h2>

          <p
            className="
            mb-2
            text-sm 
            sm:text-base 
            text-gray-300 
         
            "
          >
            {activeProject.description}
          </p>

          <ul className="list-disc pl-5 ">
            {activeProject.features.map((feature, i) => (
              <li
                key={`${activeProject.title}-${i}`}
                className="
        opacity-0
        translate-y-5
        animate-[featureIn_0.9s_cubic-bezier(0.22,1,0.36,1)_forwards]
      "
                style={{
                  animationDelay: `${i * 180}ms`,
                }}
              >
                {feature}
              </li>
            ))}
          </ul>

          <div
            className="
            flex 
            flex-wrap 
            gap-2 
            sm:gap-3 
            mt-8
            "
          >
            {activeProject.tech.map((tech, i) => (
              <span
                key={`${activeProject.title}-${i}`}
                className="
      px-3 py-1.5
      sm:px-4 sm:py-2
      text-xs sm:text-sm
      rounded-full

      border border-gray-300/40
      bg-white/90
      text-black

      shadow-sm
      hover:shadow-[0_4px_15px_rgba(0,0,0,0.12)]

      transition-all duration-300 ease-out
      hover:scale-[1.04]
      hover:border-gray-400
      hover:bg-white

      opacity-0
      translate-y-3
      animate-[techIn_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]
    "
                style={{
                  animationDelay: `${i * 120}ms`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <ScrollProgress
          progress={progress}
          total={projects.length}
          activeIndex={activeIndex}
        />

        {/* RIGHT SCROLL */}

        <div className="w-full">
          {projects.map((project, index) => (
            <div
              key={index}
              data-index={index}
              className="
        project-item
        min-h-[45vh]
        sm:min-h-[60vh]
        lg:min-h-[55vh]
        flex
        flex-col
        lg:flex-row
        items-center
      "
            >
              {/* Mobile Only */}
              <div className="lg:hidden w-full mb-8">
                <h2 className="text-3xl font-bold mb-4">{project.title}</h2>

                <p className="text-gray-300 leading-7 mb-6">
                  {project.description}
                </p>

                <ul className="list-disc pl-5 space-y-2">
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full border border-white/20 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <HoverCircle>
                <div
                  className="
    grid
    grid-cols-1
    lg:grid-cols-3
    gap-2
    sm:gap-3
    lg:gap-5
    px-2
    sm:px-6
    lg:px-10
    w-200
  "
                >
                  {/* SMALL CARD */}

                  <div
                    className={`
      hidden
      md:block
      w-full
      h-28
      lg:h-45
      rounded-lg
      lg:rounded-3xl
      
      overflow-hidden
      relative
    `}
                    style={{
                      backgroundImage: `
    radial-gradient(
      ellipse at 85% 10%,
      ${project.glow} 0%,
      transparent 48%
    ),
    radial-gradient(
      ellipse at 12% 85%,
      ${project.glow} 0%,
      transparent 42%
    ),
    ${project.color}
  `,
                    }}
                  >
                    <Image
                      src="/iphone.png"
                      width={140}
                      height={300}
                      alt="iPhone"
                      className="
        absolute
        bottom-0
        left-1/2
        -translate-x-1/2
        w-24
        lg:w-35 
        top-7
      "
                    />
                  </div>

                  {/* BIG CARD */}

                  <div
                    className={`
      col-span-1
      lg:col-span-2
      lg:row-span-2
      w-90
      h-40
      sm:h-64
      lg:h-94
      rounded-lg
      lg:rounded-3xl
      overflow-hidden
      relative
    `}
                    style={{
                      backgroundImage: `
                    radial-gradient(
                      ellipse at 85% 10%,
                      ${project.glow} 0%,
                      transparent 48%
                    ),
                    radial-gradient(
                      ellipse at 12% 85%,
                      ${project.glow} 0%,
                      transparent 42%
                    ),
                    ${project.color}
                  `,
                    }}
                  >
                    <Image
                      src="/ipad.png"
                      width={300}
                      height={600}
                      alt="iPad"
                                  className="
                    absolute
                    top-25
                    left-1/2
                    -translate-x-1/2
                    w-[85%]
                    sm:w-[80%]
                    lg:w-[95%]
                  "
                    />
                  </div>

                  {/* SMALL CARD */}

                  <div
                    className={`
      hidden
      md:block
      w-full
      h-28
      lg:h-45
      rounded-lg
      lg:rounded-3xl
      overflow-hidden
      relative
    `}
                    style={{
                      backgroundImage: `
                    radial-gradient(
                      ellipse at 85% 10%,
                      ${project.glow} 0%,
                      transparent 48%
                    ),
                    radial-gradient(
                      ellipse at 12% 85%,
                      ${project.glow} 0%,
                      transparent 42%
                    ),
                    ${project.color}
                  `,
                    }}
                  >
                    <Image
                      src="/iphone.png"
                      width={140}
                      height={300}
                      alt="iPhone"
                      className="
                      absolute
                      bottom-0
                      left-1/2
                      -translate-x-1/2
                      w-24
                        lg:w-35 
                      top-7   
                    "
                    />
                  </div>
                </div>
              </HoverCircle>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectShowcase;
