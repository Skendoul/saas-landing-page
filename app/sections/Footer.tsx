import Image from "next/image";
import logo from "@/public/logosaas.png";
import SocialX from "@/public/social-x-wh.svg";
import SocialInsta from "@/public/social-insta-wh.svg";
import SocialLinkedIn from "@/public/social-linkedin-wh.svg";
import SocialPin from "@/public/social-pin-wh.svg";
import SocialYoutube from "@/public/social-youtube-wh.svg";

export const Footer = () => {
  return (
    <footer className=" bg-black text-[#BCBCBC] text-sm py-10 text-center">
      <div className=" container mx-auto px-8 lg:px-35 mt-20">
        <div className="inline-flex relative before:content-[''] before:top-2 before:bottom-0 before:h-full before:blur-sm before:w-full before:bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD9B,#C2F0B1,#2FD8FE)] before:absolute">
          <Image src={logo} alt="Logo" height={40} className=" relative" />
        </div>
        <nav className=" flex flex-col md:flex-row md:justify-center gap-6 mt-6">
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Custmoers</a>
          <a href="#">Pricing</a>
          <a href="#">Help</a>
          <a href="#">Careers</a>
        </nav>
        <div className=" flex justify-center gap-6 mt-6">
          <Image src={SocialX} alt="social x" className="" />
          <Image src={SocialInsta} alt="social x" />
          <Image src={SocialLinkedIn} alt="social x" />
          <Image src={SocialPin} alt="social x" />
          <Image src={SocialYoutube} alt="social x" />
        </div>
        <p className=" mt-6">&copy; 2025 Your Company, Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};
