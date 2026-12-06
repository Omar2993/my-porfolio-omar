"use client";

import AnimatedGradientText from "./AnimatedGradientText";
import React from "react";
import ThreeDImageCarousel from "./ThreeDImageCarousel";
import Link from "next/link";
import { archivoBlack } from "@/app/fonts";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";

const ProfileSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        relative
        w-full
        overflow-hidden
        bg-white
        py-20
        text-neutral-900
        sm:py-24
        md:py-28
        lg:py-32
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-5
          sm:px-8
          lg:px-12
          xl:px-16
        "
      >
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-14
            lg:grid-cols-2
            lg:gap-20
            xl:gap-28
          "
        >
          {/* Text */}
          <div className="w-130 ">
            {/* Small label */}
            <div className="mb-6 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-8 bg-neutral-900 sm:w-10" />

              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.28em]
                  text-neutral-500
                  sm:text-xs
                "
              >
                About Me
              </span>
            </div>
            {/* Heading */}
            <h2
              id="about-heading"
              className={`${archivoBlack.className}
               text-6xl
              `}
            >
              Building the bridge between ideas and
              <p>
                <AnimatedGradientText>experiences.</AnimatedGradientText>
              </p>
            </h2>
            {/* Description */}
            <div
              className="
                mt-7
                max-w-2xl
                space-y-5
                text-sm
                leading-7
                text-neutral-500
                sm:mt-8
                sm:text-base
                sm:leading-8
                md:text-lg
              "
            >
             <p>
  I'm Jabed Omar, a developer who turns ideas into modern,
  high-performance web applications. I focus on writing clean,
  reusable code and building smooth, reliable user experiences.
</p>

<p>
  I work with React and Next.js, building responsive websites
  and full-stack applications with a strong focus on
  performance, functionality, and scalability.
</p>

<p>
  From personal projects to real-world applications, I enjoy
  solving technical challenges and turning creative ideas
  into practical digital solutions.
</p>

<p>
  My goal is to build meaningful digital experiences that
  help businesses grow and bring ideas to life.
</p>
            </div>
            {/* Social Links */}
            <nav
              aria-label="Social media links"
              className="mt-8 flex flex-wrap gap-4 sm:mt-9"
            >
              <a href="#" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>

              <a href="#" aria-label="GitHub">
                <FaGithub />
              </a>

              <a href="#" aria-label="Twitter">
                <FaXTwitter />
              </a>
            </nav>
            {/* CTA */}
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-4 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-medium text-neutral-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-50 hover:shadow-md"
            >
              <span>Dive in deeper</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </Link>
          </div>

          {/* 3D Image */}
          <div
            className="
              relative
              w-full
              
              p-3
              sm:p-4
            "
          >
            <div className="h-full min-h-[294px] w-full sm:min-h-[368px] lg:min-h-[468px]">
              <ThreeDImageCarousel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
