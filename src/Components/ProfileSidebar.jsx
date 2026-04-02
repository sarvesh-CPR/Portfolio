import React from "react";

const ProfileSidebar = () => {
  return (
    <div className="h-full rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 border border-zinc-800 shadow-xl flex flex-col justify-between">

      {/* PROFILE */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Sarveshwar Singh
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Full Stack Developer • SIH 2025
        </p>

        <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
          Passionate about building real-world systems using
          <span className="text-emerald-400 font-medium"> React & Js</span>,
          <span className="text-emerald-400 font-medium"> Java</span>,
          and scalable cloud architecture.
        </p>
      </div>

      {/* CURRENT PROJECT */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
          Currently Working On
        </h3>

        <div className="mt-3 rounded-xl bg-zinc-900 border border-zinc-800 p-4">
          <h4 className="text-lg font-semibold text-white">
            🌾 Krishi – Smart Services Agriculture Platform
          </h4>
          <p className="text-sm text-zinc-400 mt-2">
            A multi-service AgriTech ecosystem built for Smart India Hackathon
            with microservices, AI & multilingual support.
          </p>
        </div>
      </div>

      {/* TECH STACK */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-2 mt-3">
          {[
            "React",
            "Redux Toolkit",
            "Java",
            "MySQL",
            "JDBC / JPA / Hibernate",
            "Mongodb",
            "Spring",
            "Azure"
          ].map((tech, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mt-8 text-center">
        <div>
          <p className="text-xl font-bold text-white">12+</p>
          <p className="text-xs text-zinc-400">Microservices</p>
        </div>
        <div>
          <p className="text-xl font-bold text-white">5+</p>
          <p className="text-xs text-zinc-400">Hackathons</p>
        </div>
        <div>
          <p className="text-xl font-bold text-white">3</p>
          <p className="text-xs text-zinc-400">Internships</p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex gap-3 mt-8">
        <a
          href="https://linkedin.com"
          target="_blank"
          className="flex-1 text-center text-sm py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com"
          target="_blank"
          className="flex-1 text-center text-sm py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition text-white"
        >
          GitHub
        </a>
      </div>
    </div>
  );
};

export default ProfileSidebar;
