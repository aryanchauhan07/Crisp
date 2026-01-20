import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const HomeHeroText = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10 pt-40 text-center text-white px-6"
    >
      {/* INTRO LINE */}
      <p className="uppercase tracking-[0.4em] text-white/60 mb-6">
        Your Personal AI Fitness System
      </p>

      {/* MAIN HEADLINE */}
      <h1 className="text-[10vw] lg:text-[7vw] leading-[1.05] font-light tracking-tight">
        Build your body
        <span className="block text-[#D3FD50]">with intelligence</span>
      </h1>

      {/* SUBTEXT */}
      <p className="mt-6 text-lg lg:text-xl text-white/70 max-w-3xl mx-auto">
        Track calories. Generate meals. Analyze nutrition. Let AI design your health.
      </p>
    </div>
  );
};

export default HomeHeroText;
