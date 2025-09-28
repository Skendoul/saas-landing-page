import Image from "next/image";
import Logo from "@/public/logosaas.png";
import MenuIcon from "@/public/menu.svg";

export const Header = () => {
  return (
    <header className=" sticky top-0 backdrop-blur-sm z-10 ">
      <div className="flex justify-center items-center py-3 bg-black text-white text-sm gap-3">
        <p className=" text-white/60 hidden md:block">
          Streamline you workflow and boost your productivity
        </p>
        <div className=" inline-flex gap-1 items-center ">
          <p>Get started for free</p>
          <Image
            src="/arrow-right.svg"
            alt="Arrow Right"
            width={16}
            height={16}
            className=" inline-flex justify-center items-center "
          />
        </div>
      </div>
      <div className=" px-10 py-5 lg:px-35">
        <div className=" container">
          <div className="flex items-center justify-between">
            <Image src={Logo} alt="Saas Logo" height={40} width={40} />
            <Image src={MenuIcon} alt="Logo" className=" h-5 w-5 md:hidden" />
            <nav className=" hidden md:flex gap-6 text-black/60 items-center">
              <a href="#">About</a>
              <a href="#">Features</a>
              <a href="#">Customers</a>
              <a href="#">Updates</a>
              <a href="#">Help</a>
              <button className=" bg-black text-white px-4 py-2 rounded-lg font-medium inline-flex justify-content align-self justify-center tracking-tight ">
                Get for free
              </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
