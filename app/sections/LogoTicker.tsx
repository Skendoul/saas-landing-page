"use client";

import acmelLogo from "@/public/logo-acme.png";
import quantumLogo from "@/public/logo-quantum.png";
import echLogo from "@/public/logo-echo.png";
import celestialLogo from "@/public/logo-celestial.png";
import pulesLogo from "@/public/logo-pulse.png";
import apexLogo from "@/public/logo-apex.png";
import Image from "next/image";
import { motion } from "framer-motion";

export const LogoTicker = () => {
  return (
    <div className=" py-8 md:py-12 bg-white">
      <div className="mx-auto px-8 lg:px-35">
        <div className=" flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <motion.div
            className=" flex gap-14 flex-none pr-14"
            animate={{ translate: "-50%" }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
          >
            <Image
              src={acmelLogo}
              alt="Acmel Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={quantumLogo}
              alt="Quantum Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={echLogo}
              alt="Echo Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={celestialLogo}
              alt="Celestial Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={pulesLogo}
              alt="Pules Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={apexLogo}
              alt="Apex Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={acmelLogo}
              alt="Acmel Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={quantumLogo}
              alt="Quantum Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={echLogo}
              alt="Echo Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={celestialLogo}
              alt="Celestial Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={pulesLogo}
              alt="Pules Logo"
              className=" logo-ticker-image"
            />
            <Image
              src={apexLogo}
              alt="Apex Logo"
              className=" logo-ticker-image"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
