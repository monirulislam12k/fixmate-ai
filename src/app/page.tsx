
"use client";

import Link from "next/link";
import { useState } from "react";

const devices = [
  { id: "refrigerator", icon: "❄️", en: "Refrigerator", bn: "ফ্রিজ", detail: "Cooling & temperature" },
  { id: "television", icon: "📺", en: "Television", bn: "টেলিভিশন", detail: "Display & power" },
  { id: "air-conditioner", icon: "🌬️", en: "Air Conditioner", bn: "এসি", detail: "Cooling & airflow" },
  { id: "washing-machine", icon: "🫧", en: "Washing Machine", bn: "ওয়াশিং মেশিন", detail: "Wash & spin" },
  { id: "electric-fan", icon: "🌀", en: "Electric Fan", bn: "ইলেকট্রিক ফ্যান", detail: "Motor & operation" },
];

export default function Home() {
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [selectedDevice, setSelectedDevice] = useState("");

  const bn = language === "bn";

  return (
    <main className="min-h-screen overflow-hidden text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#090b10]/80 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="blue-gradient blue-glow flex h-11 w-11 items-center justify-center rounded-2xl text-xl font-black">
              F
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">
                FixMate <span className="text-[#55c7ff]">AI</span>
              </p>
              <p className="text-[9px] tracking-[2.5px] text-gray-500">
                SMART TROUBLESHOOTING
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a href="#devices" className="transition hover:text-white">
              {bn ? "ডিভাইস" : "Devices"}
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              {bn ? "কীভাবে কাজ করে" : "How it works"}
            </a>
            <a href="#safety" className="transition hover:text-white">
              {bn ? "নিরাপত্তা" : "Safety"}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(bn ? "en" : "bn")}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300 transition hover:border-blue-400/50"
            >
              {bn ? "EN" : "বাংলা"}
            </button>
            <a
              href="#devices"
              className="blue-gradient rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg shadow-blue-500/20 transition hover:brightness-110"
            >
              {bn ? "শুরু করুন" : "Get Started"}
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative grid-background">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.12] blur-[150px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs text-blue-200">
              <span className="pulse-blue h-2 w-2 rounded-full bg-[#55c7ff]" />
              {bn ? "AI চালিত স্মার্ট ট্রাবলশুটিং" : "AI-POWERED SMART TROUBLESHOOTING"}
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              {bn ? "আপনার যন্ত্রের" : "Your Device."}
              <br />
              <span className="text-gradient">
                {bn ? "সমস্যার সমাধান।" : "Understand the Problem."}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              {bn
                ? "যন্ত্রের সমস্যা বর্ণনা করুন। AI সম্ভাব্য কারণ বুঝতে, নিরাপদ পদক্ষেপ জানতে এবং পরবর্তী করণীয় নির্ধারণে সাহায্য করবে।"
                : "Describe your appliance problem. FixMate AI helps you understand possible causes, safe checks, and recommended next steps."}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#devices"
                className="blue-gradient blue-glow rounded-xl px-7 py-4 font-semibold transition hover:-translate-y-1 hover:brightness-110"
              >
                {bn ? "সমস্যা বিশ্লেষণ করুন" : "Diagnose a Problem"} →
              </a>
              <a
                href="#how-it-works"
                className="rounded-xl border border-white/10 bg-white/[0.03] px-7 py-4 font-semibold text-gray-300 transition hover:border-blue-400/40 hover:text-white"
              >
                {bn ? "কীভাবে কাজ করে" : "How It Works"}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-xs text-gray-500">
              <span>✦ {bn ? "AI সহায়তা" : "AI Assistance"}</span>
              <span>✦ {bn ? "নিরাপত্তা অগ্রাধিকার" : "Safety First"}</span>
              <span>✦ বাংলা + English</span>
            </div>
          </div>

          {/* Floating dashboard preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-blue-500/20 blur-[100px]" />

            <div className="glass blue-glow relative rounded-[30px] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-sm font-semibold">
                    {bn ? "স্মার্ট ডায়াগনস্টিক" : "Smart Diagnostics"}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {bn ? "আপনার ডিভাইসের অবস্থা" : "Your device overview"}
                  </p>
                </div>
                <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[10px] text-blue-300">
                  ● SYSTEM READY
                </span>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-2xl border border-blue-400/15 bg-[#0d1422] p-6">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/15 blur-3xl" />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-xs tracking-widest text-gray-500">
                      DEVICE ANALYSIS
                    </p>
                    <h3 className="mt-3 text-xl font-semibold">
                      {bn ? "স্মার্ট অ্যাসিস্ট্যান্ট" : "Smart Assistant"}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-gray-400">
                      {bn ? "সম্ভাব্য সমস্যা শনাক্তে প্রস্তুত" : "Ready to analyze possible issues"}
                    </p>
                  </div>
                  <div className="float-animation flex h-24 w-24 items-center justify-center rounded-[28px] border border-blue-400/20 bg-blue-500/10 text-5xl">
                    ✧
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="glass-soft rounded-2xl p-4">
                  <span className="text-xl">🔍</span>
                  <p className="mt-3 text-sm font-semibold">AI Analysis</p>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Possible causes
                  </p>
                </div>
                <div className="glass-soft rounded-2xl p-4">
                  <span className="text-xl">🛡️</span>
                  <p className="mt-3 text-sm font-semibold">Safety First</p>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Safe next steps
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.05] p-4">
                <span className="text-2xl text-cyan-300">✦</span>
                <div>
                  <p className="text-sm font-semibold text-cyan-200">
                    {bn ? "বুদ্ধিমান সহায়তা" : "Intelligent Assistance"}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {bn ? "তথ্যভিত্তিক সম্ভাব্য বিশ্লেষণ" : "Evidence-aware troubleshooting"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] text-gray-600">
                {bn ? "এটি একটি উদাহরণ, প্রকৃত ডায়াগনসিস নয়।" : "Illustrative preview — not an actual diagnosis."}
              </p>
            </div>

            <div className="glass absolute -left-5 top-24 hidden rounded-2xl p-4 sm:block">
              <span className="text-2xl">❄️</span>
              <p className="mt-2 text-xs font-semibold">Appliances</p>
              <p className="mt-1 text-[10px] text-gray-500">5 categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section id="devices" className="border-y border-white/[0.06] bg-[#0d111a]/80 py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[3px] text-[#55c7ff]">
                DEVICE CATEGORIES
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                {bn ? "আপনার যন্ত্রটি নির্বাচন করুন" : "What needs fixing today?"}
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                {bn ? "শুরু করতে নিচের তালিকা থেকে যন্ত্র নির্বাচন করুন।" : "Choose an appliance to begin your diagnosis."}
              </p>
            </div>
            <span className="text-xs text-gray-500">01 — 05 / DEVICES</span>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {devices.map((device, index) => (
              <button
                key={device.id}
                onClick={() => setSelectedDevice(device.id)}
                className={`group rounded-2xl p-5 text-left transition duration-300 hover:-translate-y-1 ${
                  selectedDevice === device.id
                    ? "border border-blue-400/60 bg-blue-500/[0.12] blue-glow"
                    : "glass-soft hover:border-blue-400/30 hover:bg-blue-500/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl transition group-hover:bg-blue-500/20">
                    {device.icon}
                  </div>
                  <span className="text-xs text-gray-600">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-semibold">
                  {bn ? device.bn : device.en}
                </h3>
                <p className="mt-2 text-xs text-gray-500">{device.detail}</p>
                <p className="mt-5 text-xs text-blue-300">
                  {selectedDevice === device.id
                    ? bn ? "নির্বাচিত ✓" : "Selected ✓"
                    : bn ? "নির্বাচন করুন →" : "Select device →"}
                </p>
              </button>
            ))}
          </div>

          {selectedDevice && (
            <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <p className="text-sm text-gray-300">
                {bn ? "ডিভাইস নির্বাচন সম্পন্ন। এখন সমস্যা বর্ণনা করুন।" : "Device selected. Continue to describe the problem."}
              </p>
              <Link
                href={`/diagnose?device=${selectedDevice}`}
                className="blue-gradient rounded-xl px-6 py-3 text-sm font-semibold transition hover:brightness-110"
              >
                {bn ? "এগিয়ে যান" : "Continue"} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Workflow */}
      <section id="how-it-works" className="py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[3px] text-[#55c7ff]">
              SIMPLE PROCESS
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              {bn ? "তিনটি সহজ ধাপ" : "How FixMate AI Works"}
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", icon: "📱", title: bn ? "যন্ত্র নির্বাচন" : "Select Your Device", desc: bn ? "আপনার যন্ত্রের ধরন নির্বাচন করুন।" : "Choose the appliance you need help with." },
              { n: "02", icon: "✍️", title: bn ? "সমস্যা বর্ণনা" : "Describe the Problem", desc: bn ? "লক্ষণ, মডেল ও প্রয়োজনীয় তথ্য দিন।" : "Tell us the symptoms and relevant device details." },
              { n: "03", icon: "🧠", title: bn ? "AI বিশ্লেষণ" : "Get AI Insights", desc: bn ? "সম্ভাব্য কারণ ও নিরাপদ পরবর্তী পদক্ষেপ জানুন।" : "Review possible causes and safe next steps." },
            ].map((step) => (
              <div key={step.n} className="glass group rounded-3xl p-8 transition hover:-translate-y-1 hover:border-blue-400/30">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-4xl font-bold text-white/[0.07]">{step.n}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section id="safety" className="px-5 pb-24 lg:px-10">
        <div className="glass mx-auto flex max-w-[1440px] flex-col gap-5 rounded-3xl border-amber-400/15 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/10 text-3xl">
            ⚠️
          </div>
          <div>
            <h3 className="text-lg font-bold text-amber-200">
              {bn ? "নিরাপত্তা সবার আগে" : "Safety Comes First"}
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-gray-400">
              {bn
                ? "FixMate AI সম্ভাব্য সমস্যা বুঝতে সহায়তা করে, এটি পেশাদার টেকনিশিয়ানের বিকল্প নয়। বৈদ্যুতিক ঝুঁকি, পোড়া গন্ধ, ধোঁয়া বা স্পার্ক দেখা গেলে যন্ত্র ব্যবহার বন্ধ করুন এবং নিরাপদে পেশাদার সহায়তা নিন।"
                : "FixMate AI provides informational assistance, not a substitute for a qualified technician. If you notice electrical hazards, burning smells, smoke, or sparks, stop using the appliance and seek professional help."}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#07090e]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 py-9 text-center sm:flex-row sm:text-left lg:px-10">
          <div>
            <p className="font-bold">
              FixMate <span className="text-[#55c7ff]">AI</span>
            </p>
            <p className="mt-2 text-xs text-gray-500">
              {bn ? "আপনার স্মার্ট ট্রাবলশুটিং সহকারী।" : "Your Universal AI Troubleshooting Assistant."}
            </p>
          </div>
          <p className="text-xs text-gray-600">
            © 2026 FixMate AI. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
