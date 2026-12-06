import React from "react";
import AnimatedGradientText from "./AnimatedGradientText";
import Image from "next/image";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostman,
  SiVercel,
  SiGooglesearchconsole,
} from "react-icons/si";
const skills = [
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "ReactJS", icon: FaReact, color: "text-cyan-400" },
  { name: "NextJS", icon: SiNextdotjs, color: "text-white" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
  { name: "Framer Motion", icon: SiFramer, color: "text-pink-400" },
  { name: "NodeJS", icon: FaNodeJs, color: "text-green-500" },
  { name: "ExpressJS", icon: SiExpress, color: "text-white" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
  { name: "Mongoose", icon: SiMongoose, color: "text-red-400" },
  { name: "REST API", icon: SiPostman, color: "text-orange-500" },
  { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
  { name: "GitHub", icon: FaGithub, color: "text-white" },
  { name: "Vercel", icon: SiVercel, color: "text-white" },
  { name: "Responsive Design", icon: FaReact, color: "text-cyan-400" },
  { name: "SEO", icon: SiGooglesearchconsole, color: "text-blue-400" },
];
const SkillSet = () => {
  return (
    <section className="w-full py-40 px-6">
      <div className="relative flex justify-center">
        <Image
          src="/flower.png"
          alt=""
          width={1000}
          height={1000}
          className="
      absolute
      left-1/2
      top-1/2
      w-auto
      h-64
      md:h-80
      lg:h-170
      z-0
      animate-slow-rotate
    "
        />
      </div>{" "}
      <div
        className="
        max-w-7xl 
        mx-auto 
        flex 
        flex-col 
        items-center 
        justify-center
        text-center
      "
      >
        <p
          className="
          text-sm
          md:text-base
          uppercase
          tracking-[0.3em]
          text-gray-400
          mb-4
          z-10
        "
        >
          My Skillset
        </p>

        <h1
          className="
         z-10
          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-7xl
          font-bold
          leading-tight
          tracking-tight
        "
        >
          The Magic{" "}
          <span className="text-gray-400">
            <AnimatedGradientText>Behind</AnimatedGradientText>
          </span>
        </h1>

        <p
          className="
          mt-6
          max-w-2xl
          text-sm
          sm:text-base
          md:text-lg
          text-gray-400
          leading-7
        "
        >
          Exploring the technologies, tools, and creative process behind
          building modern digital experiences.
        </p>

     {/* Skills */}
<div
  className="
    mt-14
    max-w-5xl
    flex
    flex-wrap
    justify-center
    gap-4
  "
>
  {skills.map((skill, index) => {
    const Icon = skill.icon;

    return (
      <div
        key={index}
        className="
          flex
          items-center
          gap-2.5
          px-5
          py-3
          rounded-full
          border
          border-gray-800
          bg-neutral-900
          text-sm
          md:text-base
          text-gray-300
          hover:text-white
          hover:border-gray-500
          transition
          duration-300
        "
      >
      <Icon className={`text-lg ${skill.color}`} />
        <span>{skill.name}</span>
      </div>
    );
  })}
</div>
      </div>
    </section>
  );
};

export default SkillSet;
