import { Button } from "./ui/button";
import HeroImage from "../assets/hero-image.webp";

function Hero() {
  return (
    <div
      className="hero-gradient h-[88vh] flex justify-evenly items-center hero-glow"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
      }}
    >
      <div className="flex flex-col justify-center w-[50%] h-15 gap-8">
        <p className="text-white text-5xl font-bold w-[75%] leading-tight hero-text-title">
          The number 1st in Direct Response Marketing
        </p>
        <p className="text-[#ffffffe6] text-2xl font-light font-[Montserrat]">
          We are a company specialized in high-quality nutraceutical products,
          focused on developing and distributing innovative solutions for
          international markets.
        </p>
        <Button className={"w-[26%] h-full rounded-xl bg-[#e0195a]"}>
          Learn About SIP &gt;
        </Button>
      </div>
      <div className="flex">
        <div className="orbit-wrapper">
          <img src={HeroImage} className="w-40 md:w-56 lg:w-72" />

          <div className="ring ring-1">
            <div className="plant planet-1" />
          </div>

          <div className="ring ring-2">
            <div className="planet planet-2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
