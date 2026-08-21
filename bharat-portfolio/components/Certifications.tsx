"use client";

import React, { useState } from "react";
import { certificationsData } from "../data/portfolioData";
import { Award, CheckCircle, ExternalLink, ShieldCheck, Eye, X, Sparkles } from "lucide-react";

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  return (
    <section id="certifications" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-blue-500/15 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Official Certificates &amp;{" "}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Accreditations
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Click on any certificate to view the verified full-size document, credential codes, and official signatures.
          </p>
        </div>

        {/* Certifications Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* 1. AZ-900 Card */}
          <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-xl hover:border-cyan-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              {/* Visual Certificate Sheet Preview */}
              <div
                onClick={() => setSelectedCert("az-900")}
                className="cursor-pointer relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/80 p-5 flex flex-col justify-between shadow-inner group-hover:scale-[1.01] transition-transform duration-300 select-none"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 opacity-95" />
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-600/15 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <p className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                      Microsoft Certified
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-cyan-400 tracking-wide">
                      Azure Fundamentals
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>

                <div className="relative z-10 my-auto py-2">
                  <p className="text-[10px] text-slate-400">This is to certify that</p>
                  <p className="text-lg sm:text-xl font-extrabold text-white tracking-wide border-b border-white/10 pb-1 w-fit">
                    Bharat Pratap Singh
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-300 mt-1">
                    has successfully completed the requirements of{" "}
                    <span className="text-cyan-300 font-semibold">Azure Fundamentals</span>
                  </p>
                  <p className="text-[9px] text-slate-400 mt-1 font-mono">Date Issued: May 18, 2026</p>
                </div>

                <div className="relative z-10 flex items-end justify-between pt-2 border-t border-white/10 text-[9px] text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                      <div className="bg-[#f25022] w-1.5 h-1.5" />
                      <div className="bg-[#7fba00] w-1.5 h-1.5" />
                      <div className="bg-[#00a4ef] w-1.5 h-1.5" />
                      <div className="bg-[#ffb900] w-1.5 h-1.5" />
                    </div>
                    <span className="text-white font-semibold">Microsoft</span>
                  </div>
                  <div className="text-right">
                    <p className="text-cyan-300 font-bold">Satya Nadella</p>
                    <p className="text-[8px] text-slate-400">Chief Executive Officer</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-indigo-950/70 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-indigo-600" /> Click to View Full Certificate
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Microsoft Azure Fundamentals (AZ-900)
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 text-[11px] font-semibold">
                    Official Microsoft
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Validates foundational knowledge of cloud services, Azure architecture, security, privacy, compliance, and cloud pricing.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedCert("az-900")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-sm"
              >
                <Eye className="w-3.5 h-3.5" /> View Full Preview
              </button>
              <a
                href="https://verify.certiport.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <span>Code: <strong>42oa-XMSn</strong></span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 2. Techhnnessine Internship Card */}
          <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-xl hover:border-emerald-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              {/* Visual Certificate Sheet Preview */}
              <div
                onClick={() => setSelectedCert("internship")}
                className="cursor-pointer relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-[#faf7ee] dark:bg-[#1a1c23] border-4 border-amber-200/80 dark:border-amber-900/50 p-5 flex flex-col justify-between shadow-inner group-hover:scale-[1.01] transition-transform duration-300 select-none"
              >
                <div className="text-center relative z-10">
                  <p className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-amber-100 tracking-wider">
                    CERTIFICATE OF INTERNSHIP
                  </p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 italic">
                    This certificate is awarded to
                  </p>
                </div>

                <div className="text-center my-auto py-1 relative z-10">
                  <p className="text-lg sm:text-xl font-bold font-serif text-slate-900 dark:text-white border-b border-amber-300/60 dark:border-amber-700 pb-1 inline-block px-4">
                    Bharat Pratap Singh
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-slate-700 dark:text-slate-300 mt-1 max-w-sm mx-auto leading-tight">
                    for successfully completing a 6 months Internship in{" "}
                    <strong className="text-emerald-700 dark:text-emerald-400">Data &amp; Web Development</strong> from <strong>03-02-2025</strong> to <strong>31-07-2025</strong> at <strong>Techhnnessine, Bharat</strong>.
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-[8px] text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[8px] font-bold text-slate-800 dark:text-slate-200">
                      ISO 27001
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[8px] font-bold text-slate-800 dark:text-slate-200">
                      UAF
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[8px] font-bold text-slate-800 dark:text-slate-200">
                      MSME
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-slate-200">CEO &amp; FOUNDER</p>
                    <p className="text-[7px]">Techhnnessine, Bharat</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-emerald-600" /> Click to View Full Certificate
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Data &amp; Web Development Internship Certificate
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold">
                    Verified 6 Months
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Awarded by Techhnnessine, Bharat (ISO 27001 Certified &amp; UAF Accredited) for excellence during the 6-month technical internship.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedCert("internship")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-all shadow-sm"
              >
                <Eye className="w-3.5 h-3.5" /> View Full Preview
              </button>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Verified Credential
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Modals */}
      {selectedCert === "az-900" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Microsoft Certified: Azure Fundamentals</h3>
                  <p className="text-xs text-cyan-400">Official Microsoft Credential (AZ-900)</p>
                </div>
              </div>

              <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-slate-950 via-[#0a1024] to-slate-950 border border-slate-700/80 text-white space-y-8 shadow-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
                      Microsoft Certified
                    </h2>
                    <p className="text-base sm:text-lg font-semibold text-cyan-400">Azure Fundamentals</p>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-blue-600/20 border border-blue-400/40 text-cyan-300 text-xs font-mono font-bold">
                    FUNDAMENTALS
                  </div>
                </div>

                <div className="space-y-2 py-4">
                  <p className="text-xs text-slate-400">This is to certify that</p>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide border-b border-slate-700 pb-2">
                    Bharat Pratap Singh
                  </h1>
                  <p className="text-sm text-slate-300 pt-2">
                    has successfully completed the requirements of{" "}
                    <strong className="text-cyan-300 font-semibold">Azure Fundamentals</strong>
                  </p>
                  <p className="text-xs text-slate-400 font-mono">Date Issued: May 18, 2026</p>
                </div>

                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div className="grid grid-cols-2 gap-1 w-5 h-5">
                      <div className="bg-[#f25022] w-2 h-2" />
                      <div className="bg-[#7fba00] w-2 h-2" />
                      <div className="bg-[#00a4ef] w-2 h-2" />
                      <div className="bg-[#ffb900] w-2 h-2" />
                    </div>
                    <span className="text-lg font-bold text-white font-sans">Microsoft</span>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-bold text-white">Satya Nadella</p>
                    <p className="text-xs text-slate-400">Chief Executive Officer, Microsoft</p>
                    <p className="text-xs text-cyan-400 font-mono mt-1">
                      Verification Code: <strong>42oa-XMSn</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-400 font-mono">
                  Verify at:{" "}
                  <a href="https://verify.certiport.com" target="_blank" className="text-cyan-400 underline">
                    verify.certiport.com
                  </a>{" "}
                  (Code: 42oa-XMSn)
                </p>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedCert === "internship" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                  <Award className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Certificate of Internship (Techhnnessine, Bharat)
                  </h3>
                  <p className="text-xs text-emerald-400">
                    6-Month Technical Internship in Data &amp; Web Development
                  </p>
                </div>
              </div>

              <div className="p-8 sm:p-12 rounded-2xl bg-[#faf7ee] text-slate-900 border-4 border-amber-300/80 space-y-6 shadow-2xl relative">
                <div className="text-center space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-wider text-slate-900">
                    CERTIFICATE OF INTERNSHIP
                  </h2>
                  <p className="text-xs text-slate-600 italic">This certificate is proudly awarded to</p>
                </div>

                <div className="text-center space-y-3 py-2">
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 border-b-2 border-amber-400 pb-2 inline-block px-8">
                    Bharat Pratap Singh
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed pt-2">
                    for successfully completing a 6 months Internship in{" "}
                    <strong className="text-emerald-800">Data &amp; Web Development</strong> from{" "}
                    <strong>03-02-2025</strong> to <strong>31-07-2025</strong> at{" "}
                    <strong>Techhnnessine, Bharat</strong>. During this 6 months period, we found him to be
                    consistent and hardworking. We wish him all the best for future Endeavors.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-1 rounded bg-slate-200 text-slate-800 font-bold text-[10px]">
                      ISO 27001 Certified
                    </span>
                    <span className="px-2 py-1 rounded bg-slate-200 text-slate-800 font-bold text-[10px]">
                      UAF CISO
                    </span>
                    <span className="px-2 py-1 rounded bg-slate-200 text-slate-800 font-bold text-[10px]">
                      MSME Govt of India
                    </span>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-sm font-bold text-slate-900 font-serif">CEO &amp; FOUNDER</p>
                    <p className="text-xs text-slate-600">Techhnnessine, Bharat</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-400">Duration: 03-02-2025 to 31-07-2025 (6 Months)</p>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
