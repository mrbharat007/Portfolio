"use client";

import React from "react";
import { personalInfo } from "../data/portfolioData";
import {
  GraduationCap,
  Briefcase,
  Award,
  Sparkles,
  CheckCircle2,
  FileText,
  MapPin,
  Mail,
  Code2,
  Cpu,
  Flame,
  ArrowRight,
} from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-indigo-500" />,
      title: "B.Tech in CSE (AIML)",
      desc: "Specialized in Artificial Intelligence and Machine Learning at GLA University, Mathura.",
    },
    {
      icon: <Briefcase className="w-5 h-5 text-cyan-500" />,
      title: "6-Month Internship Experience",
      desc: "Hands-on experience in Web Development, API integration, and Data Engineering workflows.",
    },
    {
      icon: <Award className="w-5 h-5 text-emerald-500" />,
      title: "Certified Professional",
      desc: "Microsoft Azure Fundamentals (AZ-900) & Full Stack Development Engineer certified.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-500" />,
      title: "Full-Stack & Data Architecture",
      desc: "Strong grasp of Python, Java, JavaScript, Web Development, SQL databases, and DBMS.",
    },
  ];

  return (
    <section id="about" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/30">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Driven by Curiosity, Grounded in{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Engineering Excellence
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A snapshot into my academic background, technical journey, and what fuels my passion for software engineering.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900/80 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-black/20 space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <span>My Background & Journey</span>
              </h3>

              {personalInfo.aboutDetailed.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Quick Details List */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">Location:</strong> Mathura, UP, India
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <GraduationCap className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">University:</strong> GLA University
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Cpu className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">Focus:</strong> AI / ML & Full Stack
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">Email:</strong> {personalInfo.email}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Full Resume</span>
                </a>
                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 font-medium text-sm transition-all"
                >
                  <span>Explore Skills</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Highlights & Stats Right Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Key Highlight Cards */}
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/40 transition-all duration-300 flex items-start gap-4 group"
              >
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform duration-300 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* Quick Metrics Banner */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 border border-slate-200/80 dark:border-slate-800 text-center"
                >
                  <p className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-200 mt-0.5">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.subtext}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
