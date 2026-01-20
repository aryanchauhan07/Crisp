import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useRef } from "react";
import { NavbarContext } from "../../context/NavContext";
import { useNavigate } from "react-router-dom";

const FullScreenNav = () => {
  const containerRef = useRef(null);
  const stairsRef = useRef([]);
  const linksRef = useRef([]);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  const navigate = useNavigate();

  useGSAP(() => {
    const tl = gsap.timeline({ paused: true });

    tl.set(containerRef.current, { display: "block" })
      .fromTo(
        stairsRef.current,
        { height: "0%" },
        {
          height: "100%",
          duration: 0.9,
          ease: "power4.inOut",
          stagger: 0.1,
        }
      )
      .fromTo(
        linksRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
        },
        "-=0.4"
      );

    if (navOpen) {
      tl.play();
    } else {
      tl.reverse().then(() => {
        gsap.set(containerRef.current, { display: "none" });
      });
    }
  }, [navOpen]);

  const options = [
    {
      title: "About Crisp",
      words: ["AI Fitness", "Smart Nutrition", "Health OS", "Wellness AI"],
      link: "/about",
    },
    {
      title: "Plans",
      words: ["Free Plan", "Pro AI", "Ultra Access", "Personal Coach"],
      link: "/pricing",
    },
    {
      title: "Contact",
      words: ["Support", "Feedback", "Help Desk", "Community"],
      link: "/contact",
    },
    {
      title: "Blogs",
      words: ["Fitness", "Nutrition", "Guides", "Insights"],
      link: "/blogs",
    },
  ];

  const handleNavigate = (link) => {
    setNavOpen(false);
    setTimeout(() => {
      navigate(link);
    }, 500);
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 hidden z-[100] text-white"
    >
      {/* STAIRS BACKGROUND */}
      <div className="absolute inset-0 flex">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            ref={(el) => (stairsRef.current[i] = el)}
            className="w-1/5 bg-black"
          />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 h-full flex flex-col justify-between p-10 lg:p-20 backdrop-blur-2xl bg-black/70">

        {/* CLOSE BUTTON */}
        <div className="flex justify-end">
          <button
            onClick={() => setNavOpen(false)}
            className="group relative w-12 h-12 flex items-center justify-center"
          >
            <span className="absolute w-10 h-[2px] bg-[#D3FD50] rotate-45 transition group-hover:scale-110" />
            <span className="absolute w-10 h-[2px] bg-[#D3FD50] -rotate-45 transition group-hover:scale-110" />
          </button>
        </div>

        {/* NAV OPTIONS */}
        <div className="max-w-5xl mx-auto w-full space-y-14">
          {options.map((item, i) => (
            <div
              key={i}
              ref={(el) => (linksRef.current[i] = el)}
              onClick={() => handleNavigate(item.link)}
              className="group cursor-pointer border-b border-white/10 pb-8"
            >
              <h1 className="text-5xl lg:text-7xl font-light tracking-tight text-white group-hover:text-[#D3FD50] transition">
                {item.title}
              </h1>

              <div className="mt-5 overflow-hidden">
                <div className="flex gap-10 animate-marquee text-white/60 uppercase text-sm tracking-[0.25em]">
                  {item.words.map((word, idx) => (
                    <span key={idx} className="whitespace-nowrap">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="text-center text-white/40 text-sm tracking-widest">
          © Crisp AI — Your Personal Fitness OS
        </div>
      </div>

      {/* MARQUEE ANIMATION */}
      <style>
        {`
          .animate-marquee {
            animation: marquee 14s linear infinite;
          }

          @keyframes marquee {
            from { transform: translateX(100%); }
            to { transform: translateX(-100%); }
          }
        `}
      </style>
    </div>
  );
};

export default FullScreenNav;
