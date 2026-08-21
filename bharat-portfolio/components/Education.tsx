"use client";

import React from "react";
import { educationData } from "../data/portfolioData";
import { GraduationCap, Calendar, MapPin, Sparkles, BookOpen, CheckCircle2, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education &amp;{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Specialization
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            My formal engineering training focusing on Artificial Intelligence, Machine Learning, and Computer Science foundations.
          </p>
        </div>

        {/* Modern Education Timeline Card */}
        <div className="max-w-4xl mx-auto">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="relative rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xl shadow-slate-900/5 dark:shadow-black/20 overflow-hidden group hover:border-indigo-500/50 transition-all duration-300"
            >
              {/* Top Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/50 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>Specialization in AIML</span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>

                  <p className="text-base sm:text-lg font-medium text-indigo-600 dark:text-cyan-400">
                    {edu.field}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 pt-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {edu.institution}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    {edu.period}
                  </span>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {edu.status}
                  </span>
                </div>
              </div>

              {/* Highlights & Coursework */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6">
                {/* Highlights */}
                <div className="md:col-span-6 space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-500" />
                    <span>Academic Highlights</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {edu.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Courses */}
                <div className="md:col-span-6 space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-500" />
                    <span>Relevant Coursework</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.keyCourses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60 hover:border-indigo-400 transition-colors"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
