import React, { useEffect, useRef } from "react";
import "./About.css";
import Ring1Image from "../../Assets/Ring1.png";
import Ring2Image from "../../Assets/Ring 2.svg";
import Ring3Image from "../../Assets/Ring 6.png";
import { motion } from "framer-motion";
import { useState } from "react";
import { skillGroups } from "../../content/skills";

function About() {
  const [rotation, setRotation] = useState(0);
  const [rotation2, setRotation2] = useState(0);
  const [rotation3, setRotation3] = useState(0);

  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setRotation(window.scrollY * 0.05);
      setRotation2(-window.scrollY * 0.04);
      setRotation3(window.scrollY * 0.03);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPosition = (element) => {
    document.getElementById(element)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="aboutcontainer scroll-mt-20"
      aria-labelledby="about-heading"
    >
      <div className="aboutbox1">
        <p className="text-[#7843e9] text-xs uppercase tracking-[0.4em] mb-2 font-sans">
          About
        </p>
        <h2
          id="about-heading"
          className="text-lg md:text-4xl mb-4 text-center text-white max-w-full uppercase tracking-[0.35rem] font-display font-bold"
        >
          About Me
        </h2>
        <hr
          style={{
            height: "5px",
            width: "80px",
            backgroundColor: "#7843e9",
            borderRadius: "10px",
          }}
        />
        <p className="abouttitle font-sans text-gray-300">
          I&apos;m a Senior Associate Software Engineer at TechBridge, building
          government-sector applications and real-time product features. Outside
          of work, I create open-source tools like Revenant and
          React-Form-Toaster, with a focus on reliability, clear APIs, and
          thoughtful developer experiences.
        </p>
      </div>

      <div className="aboutallbox">
        <div className="aboutbox3">
          <div className="skillset">
            <motion.div className="tap--circle">
              <div className="tap-desc">
                <div className="tap--title text-2xl md:text-4xl text-center font-display font-bold text-white">
                  Feels like a good fit?
                  <p className="tap--title-desc text-gray-400 text-base md:text-xl font-sans font-normal mt-2">
                    Let&apos;s build something reliable together.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "tween" }}
                  className="text-center bg-[#7843e9] text-white rounded-full text-base py-3 px-8 mt-4 font-semibold hover:bg-[#6a35d9]"
                  onClick={() => scrollToPosition("contact")}
                >
                  Contact Me
                </motion.button>
              </div>
            </motion.div>
            <motion.img
              ref={ring1Ref}
              className="Ring2--image"
              src={Ring1Image}
              animate={{ rotate: rotation }}
              transition={{ type: "tween" }}
              alt=""
            />
            <motion.img
              ref={ring2Ref}
              className="Ring1--image"
              src={Ring2Image}
              animate={{ rotate: rotation2 }}
              transition={{ type: "smooth" }}
              alt=""
            />
            <motion.img
              ref={ring3Ref}
              className="Ring3--image"
              animate={{ rotate: rotation3 }}
              transition={{ type: "smooth" }}
              src={Ring3Image}
              alt=""
            />
          </div>
        </div>
      </div>

      <section
        className="w-full max-w-6xl mx-auto px-6 py-12 md:py-16"
        aria-labelledby="skills-heading"
      >
        <header className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-[#7843e9] text-xs uppercase tracking-[0.35em] mb-2">
            Toolbox
          </p>
          <h3
            id="skills-heading"
            className="text-2xl md:text-3xl text-white font-display font-bold"
          >
            Skills & technologies
          </h3>
          <p className="mt-3 text-gray-400">
            A broad toolkit for building and shipping full-stack products.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{
                y: -5,
                rotate: groupIndex % 2 === 0 ? -0.4 : 0.4,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 22,
                delay: groupIndex * 0.05,
              }}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#7843e9]/40 hover:bg-white/[0.05]"
            >
              <h4 className="text-sm font-semibold text-white mb-4">
                {group.title}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    whileHover={{ y: -2, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 16,
                    }}
                    className="cursor-default rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-gray-300 transition-colors group-hover:border-white/15 hover:border-[#a78bfa]/60 hover:bg-[#7843e9]/15 hover:text-white"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>
    </section>
  );
}

export default About;
