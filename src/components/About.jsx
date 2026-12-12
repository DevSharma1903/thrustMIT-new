import React, { useEffect } from 'react';
import MediaEngagement from './MediaEngagement';
import { aboutTeamImage } from '../data/media.js';

const About = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden bg-[#07080B] py-24 text-[#F3F5F8]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-blue-400">01 / Mission</p>
          <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">About thrustMIT</h2>
          <p className="text-lg leading-relaxed text-[#9AA3B2]">
            thrustMIT is the student rocketry team at Manipal Institute of Technology. The team brings together students to design, build, test, and fly high-power rockets.
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold sm:text-3xl">Engineering across disciplines</h3>
            <p className="max-w-[65ch] leading-relaxed text-[#9AA3B2]">
              Project results and historical specifications are being checked against team-approved records before they are presented as facts.
            </p>
            <a href="#projects" className="inline-flex min-h-11 items-center border-b border-blue-400 text-blue-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
              Explore the project archive
            </a>
          </div>

          <figure className="overflow-hidden border border-white/10 bg-[#0E1117]">
            <img
              src={aboutTeamImage.src}
              alt={aboutTeamImage.alt}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t border-white/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#9AA3B2]">
              Team thrustMIT
            </figcaption>
          </figure>
        </div>

        <MediaEngagement />
      </div>
    </section>
  );
};

export default About;
