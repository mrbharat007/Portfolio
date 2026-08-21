"use client";

import React from "react";
import { servicesData } from "../data/portfolioData";
import {
  Code2,
  BrainCircuit,
  Layout,
  Database,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-6 h-6 text-indigo-500" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-6 h-6 text-cyan-500" />;
      case "Layout":
        return <Layout className="w-6 h-6 text-emerald-500" />;
      case "Database":
        return <Database className="w-6 h-6 text-purple-500" />;
      default:
        return <Code2 className="w-6 h-6 text-indigo-500" />;
    }
  };

  return (
    <section id="services" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Services &amp;{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            High-quality development and data solutions customized for modern web applications and AI-driven platforms.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-8 shadow-xl shadow-slate-900/5 dark:shadow-black/20 hover:border-cyan-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform duration-300">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500">
                    SERVICE #{service.id.slice(0, 3).toUpperCase()}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mt-3">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
                    Key Deliverables:
                  </p>
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Callout */}
              <div className="mt-8 pt-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform"
                >
                  <span>Discuss Project Requirements</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
