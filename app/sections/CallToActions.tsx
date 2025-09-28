"use client";

import ArrowRight from "@/public/right-arrow-bl.svg";
import Image from "next/image";
import springImage from "@/public/spring.png";
import starImage from "@/public/star.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const CallToAction = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  return (
    <section
      ref={sectionRef}
      className=" bg-gradient-to-b from-white to-[#D2DCFF] py-24 overflow-x-clip"
    >
      <div className="container mx-auto px-8 lg:px-35">
        <div className="section-text relative text-center">
          <h2 className=" section-title">Sign up for free today</h2>
          <p className=" section-text mt-5">
            Celebrate the joy of accomplishment with an app designed to track{" "}
            <br />
            your progress and motivate your efforts
          </p>
          <motion.img
            src={starImage.src}
            alt="Star Image"
            width={360}
            className=" absolute -left-[350px] -top-[137px] lg:-left-25 lg:w-75 md:w-20"
            style={{
              translateY,
            }}
          />
          <motion.img
            src={springImage.src}
            alt="Spring Image"
            width={360}
            className=" absolute -right-[331px] -top-[19px] lg:-right-20 lg:w-75 md:w-20"
            style={{
              translateY,
            }}
          />
        </div>
        <div className=" flex gap-2 mt-10 justify-center">
          <button className="btn btn-primary">Get for free</button>
          <button className=" btn btn-text gap-1">
            <span>Learn more</span>
            <Image src={ArrowRight} alt="Arrow Right" className=" h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
