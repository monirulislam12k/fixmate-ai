
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const HISTORY_KEY = "fixmate-diagnosis-history";
const MAX_HISTORY = 20;

const deviceOptions = [
  { value: "refrigerator", label: "Refrigerator / ফ্রিজ" },
  { value: "television", label: "Television / টেলিভিশন" },
  { value: "air-conditioner", label: "Air Conditioner / এসি" },
  { value: "washing-machine", label: "Washing Machine / ওয়াশিং মেশিন" },
  { value: "electric-fan", label: "Electric Fan / ফ্যান" },
];

const deviceLabels: Record<string, string> = {
  refrigerator: "Refrigerator",
  television: "Television",
  "air-conditioner": "Air Conditioner",
  "washing-machine": "Washing Machine",
  "electric-fan": "Electric Fan",
};

type DiagnosisReport = {
  problem_summary: string;
  reported_facts: string[];
  possible_causes: string[];
  safe_checks: string[];
  safety_warnings: string[];
  recommended_next_steps: string[];
  professional_help_needed: boolean;
};

type DiagnosisHistoryItem = {
  id: string;
  createdAt: string;
  device: string;
  brand: string;
  model: string;
  symptoms: string;
  errorCode: string;
  language: "en" | "bn";
  report: DiagnosisReport;
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0b101b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10";

export default function DiagnosePage() {
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [device, setDevice] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [errorCode, setErrorCode] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<DiagnosisReport | null>(null);
  const [history, setHistory] = useState<DiagnosisHistoryItem[]>([]);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageError, setImageError] = useState("");

  const bn = language === "bn";

  // Load History and selected device
  useEffect(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch (error) {
      console.error("History loading error:", error);
    }

    const params = new URLSearchParams(window.location.search);
    const selectedDevice = params.get("device");

    if (selectedDevice && deviceLabels[selectedDevice]) {
      setDevice(selectedDevice);
    }
  }, []);

  // Image Preview
  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const url = URL.createObjectURL(imageFile);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  // Save History
  function saveHistory(items: DiagnosisHistoryItem[]): boolean {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
      setHistory(items);
      return true;
    } catch (error) {
      console.error("History saving error:", error);

      setMessage(
        bn
          ? "রিপোর্ট তৈরি হয়েছে, কিন্তু সংরক্ষণ করা যায়নি। Browser storage পরীক্ষা করুন।"
          : "Report generated, but could not be saved. Please check browser storage."
      );

      return false;
    }
  }

  // Open Saved Report
  function openHistoryItem(item: DiagnosisHistoryItem) {
    setLanguage(item.language);
    setDevice(item.device);
    setBrand(item.brand);
    setModel(item.model);
    setSymptoms(item.symptoms);
    setErrorCode(item.errorCode);
    setReport(item.report);
    setImageFile(null);

    setMessage(
      item.language === "bn"
        ? "সংরক্ষিত রিপোর্টটি খোলা হয়েছে।"
        : "Saved report opened successfully."
    );

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delete Single History
  function deleteHistoryItem(id: string) {
    saveHistory(history.filter((item) => item.id !== id));
  }

  // Clear All History
  function clearAllHistory() {
    if (
      window.confirm(
        bn
          ? "আপনি কি সব History মুছে ফেলতে চান?"
          : "Are you sure you want to delete all history?"
      )
    ) {
      saveHistory([]);
    }
  }

  // Submit Diagnosis
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!device || symptoms.trim().length < 10) {
      setMessage(
        bn
          ? "ডিভাইস নির্বাচন করুন এবং অন্তত ১০ অক্ষরে সমস্যাটি বর্ণনা করুন।"
          : "Select a device and describe the problem using at least 10 characters."
      );
      return;
    }

    setLoading(true);
    setMessage("");
    setReport(null);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          deviceCategory: deviceLabels[device],
          brand: brand.trim(),
          model: model.trim(),
          symptoms: symptoms.trim(),
          errorCode: errorCode.trim(),
          language: bn ? "Bangla" : "English",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            (bn
              ? "সমস্যা বিশ্লেষণ করা যায়নি। আবার চেষ্টা করুন।"
              : "Diagnosis failed. Please try again.")
        );
      }

      if (!data.report) {
        throw new Error(
          bn
            ? "AI কোনো রিপোর্ট ফেরত দেয়নি।"
            : "AI returned an empty report."
        );
      }

      const newReport = data.report as DiagnosisReport;

      setReport(newReport);

      const newItem: DiagnosisHistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        createdAt: new Date().toISOString(),
        device,
        brand: brand.trim(),
        model: model.trim(),
        symptoms: symptoms.trim(),
        errorCode: errorCode.trim(),
        language,
        report: newReport,
      };

      const saved = saveHistory(
        [newItem, ...history].slice(0, MAX_HISTORY)
      );

      setMessage(
        saved
          ? bn
            ? "AI রিপোর্ট তৈরি ও সংরক্ষণ করা হয়েছে।"
            : "AI report generated and saved successfully."
          : bn
            ? "AI রিপোর্ট তৈরি হয়েছে, কিন্তু History-তে সংরক্ষণ করা যায়নি।"
            : "AI report generated, but could not be saved to history."
      );
    } catch (error) {
      console.error("Diagnosis error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : bn
            ? "অপ্রত্যাশিত সমস্যা হয়েছে।"
            : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  // Report Sections
  const sections = report
    ? [
        {
          title: bn ? "ব্যবহারকারীর দেওয়া তথ্য" : "Reported Facts",
          items: report.reported_facts,
          color: "text-cyan-300",
          icon: "📋",
        },
        {
          title: bn ? "সম্ভাব্য কারণ" : "Possible Causes",
          items: report.possible_causes,
          color: "text-blue-300",
          icon: "🔍",
        },
        {
          title: bn ? "নিরাপদ বাহ্যিক পরীক্ষা" : "Safe External Checks",
          items: report.safe_checks,
          color: "text-emerald-300",
          icon: "✓",
        },
        {
          title: bn ? "নিরাপত্তা সতর্কতা" : "Safety Warnings",
          items: report.safety_warnings,
          color: "text-amber-300",
          icon: "⚠️",
        },
        {
          title: bn ? "পরবর্তী করণীয়" : "Recommended Next Steps",
          items: report.recommended_next_steps,
          color: "text-purple-300",
          icon: "→",
        },
      ]
    : [];

  return (
    <main className="min-h-screen text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#090b10]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="blue-gradient flex h-10 w-10 items-center justify-center rounded-xl font-bold">
              F
            </div>

            <span className="text-lg font-bold">
              FixMate <span className="text-[#55c7ff]">AI</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(bn ? "en" : "bn")}
              className="rounded-xl border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:border-blue-400/50"
            >
              {bn ? "English" : "বাংলা"}
            </button>

            <Link
              href="/"
              className="rounded-xl border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:text-white"
            >
              ← {bn ? "হোম" : "Home"}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-8 lg:grid-cols-[260px_1fr] lg:px-10 lg:py-12">
        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="glass rounded-3xl p-5">
            <p className="text-[10px] font-bold tracking-[3px] text-blue-300">
              WORKSPACE
            </p>

            <h2 className="mt-3 text-lg font-bold">FixMate AI</h2>

            <p className="mt-2 text-xs leading-6 text-gray-500">
              {bn
                ? "আপনার স্মার্ট ডায়াগনস্টিক ওয়ার্কস্পেস।"
                : "Your intelligent troubleshooting workspace."}
            </p>

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-500/10 px-3 py-3 text-sm text-blue-200">
                <span>⌕</span>
                {bn ? "নতুন ডায়াগনসিস" : "New Diagnosis"}
              </div>

              <a
                href="#history"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-white/[0.04] hover:text-white"
              >
                <span>▤</span>
                {bn ? "ডায়াগনসিস হিস্টোরি" : "Diagnosis History"}
              </a>
            </div>
          </div>

          <div className="glass rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <span className="text-xl">🛡️</span>
              <p className="text-sm font-semibold">Safety First</p>
            </div>

            <p className="mt-3 text-xs leading-6 text-gray-500">
              {bn
                ? "যন্ত্র খুলে বা অভ্যন্তরীণ বৈদ্যুতিক অংশ স্পর্শ করে পরীক্ষা করবেন না।"
                : "Never open appliances or touch internal electrical components."}
            </p>
          </div>

          <div className="glass rounded-3xl p-5">
            <p className="text-xs text-gray-500">LOCAL STORAGE</p>

            <p className="mt-2 text-2xl font-bold text-gradient">
              {history.length.toString().padStart(2, "0")}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {bn ? "সংরক্ষিত রিপোর্ট" : "Saved reports"}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <div className="min-w-0">
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs text-blue-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              SMART DIAGNOSTICS
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {bn ? "আপনার সমস্যাটি বলুন" : "Describe Your Problem"}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
              {bn
                ? "আপনার যন্ত্র সম্পর্কে প্রয়োজনীয় তথ্য দিন। AI সম্ভাব্য কারণ ও নিরাপদ পরবর্তী পদক্ষেপ বিশ্লেষণে সাহায্য করবে।"
                : "Provide details about your appliance. AI will help analyze possible causes and safe next steps."}
            </p>
          </div>

          {/* History */}
          <section
            id="history"
            className="glass mb-8 rounded-3xl p-5 sm:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[3px] text-blue-300">
                  YOUR RECORDS
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {bn ? "ডায়াগনসিস হিস্টোরি" : "Diagnosis History"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {history.length} / {MAX_HISTORY}{" "}
                  {bn ? "টি রিপোর্ট" : "reports"}
                </p>
              </div>

              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllHistory}
                  className="rounded-xl border border-red-400/20 px-3 py-2 text-xs text-red-300 transition hover:bg-red-500/10"
                >
                  {bn ? "সব মুছুন" : "Clear All"}
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 bg-black/10 px-5 py-8 text-center">
                <div className="text-3xl">▤</div>

                <p className="mt-3 text-sm text-gray-300">
                  {bn ? "এখনো কোনো রিপোর্ট নেই" : "No diagnosis history yet"}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {bn
                    ? "প্রথম সফল রিপোর্ট এখানে সংরক্ষিত হবে।"
                    : "Your first successful report will appear here."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {deviceLabels[item.device] || item.device}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-400">
                        {item.brand || item.model
                          ? `${item.brand} ${item.model}`.trim()
                          : item.symptoms}
                      </p>

                      <p className="mt-2 text-[10px] text-gray-600">
                        {new Date(item.createdAt).toLocaleString(
                          item.language === "bn" ? "bn-BD" : "en-US"
                        )}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => openHistoryItem(item)}
                        className="rounded-xl bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/25"
                      >
                        {bn ? "দেখুন" : "View"}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteHistoryItem(item.id)}
                        className="rounded-xl border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-red-400/30 hover:text-red-300"
                      >
                        {bn ? "মুছুন" : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-4 text-[10px] leading-5 text-gray-600">
              {bn
                ? "History এই Browser-এ সংরক্ষিত থাকে। Browser data মুছে ফেললে History-ও মুছে যেতে পারে।"
                : "History is stored locally in this browser. Clearing browser data may delete these records."}
            </p>
          </section>

          {/* Diagnosis Form */}
          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-5 sm:p-8"
          >
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[3px] text-blue-300">
                  DIAGNOSIS INPUT
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {bn ? "ডিভাইসের তথ্য" : "Appliance Details"}
                </h2>
              </div>

              <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-gray-500">
                STEP 01
              </span>
            </div>

            {/* Device */}
            <div className="mb-6">
              <label className="mb-3 block text-sm font-semibold">
                {bn ? "১. যন্ত্রের ধরন" : "1. Device Category"} *
              </label>

              <select
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                required
                className={inputClass}
              >
                <option value="">Select your device</option>

                {deviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand and Model */}
            <div className="mb-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-3 block text-sm font-semibold">
                  {bn ? "২. ব্র্যান্ড" : "2. Brand"}
                  <span className="ml-2 text-xs font-normal text-gray-500">
                    (Optional)
                  </span>
                </label>

                <input
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  maxLength={100}
                  placeholder="Samsung, LG, Walton..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold">
                  {bn ? "৩. মডেল নম্বর" : "3. Model Number"}
                  <span className="ml-2 text-xs font-normal text-gray-500">
                    (Optional)
                  </span>
                </label>

                <input
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  maxLength={100}
                  placeholder="Enter model number"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Symptoms */}
            <div className="mb-6">
              <label className="mb-3 block text-sm font-semibold">
                {bn ? "৪. সমস্যার বিস্তারিত" : "4. Describe the Symptoms"} *
              </label>

              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
                minLength={10}
                maxLength={3000}
                rows={6}
                placeholder={
                  bn
                    ? "যন্ত্রটিতে কী সমস্যা হচ্ছে? কখন থেকে হচ্ছে? কোনো অস্বাভাবিক শব্দ বা গন্ধ আছে কি?"
                    : "Describe what is happening, when it started, and any unusual behavior..."
                }
                className={`${inputClass} resize-y leading-7`}
              />

              <p className="mt-2 text-right text-xs text-gray-500">
                {symptoms.length}/3000
              </p>
            </div>

            {/* Error Code */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold">
                {bn ? "৫. Error Code" : "5. Error Code"}
                <span className="ml-2 text-xs font-normal text-gray-500">
                  (Optional)
                </span>
              </label>

              <input
                value={errorCode}
                onChange={(e) => setErrorCode(e.target.value)}
                maxLength={100}
                placeholder="e.g. E1, F5, E04"
                className={inputClass}
              />
            </div>

            {/* Image Upload */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold">
                {bn ? "৬. যন্ত্রের ছবি আপলোড" : "6. Upload Appliance Image"}
                <span className="ml-2 text-xs font-normal text-gray-500">
                  (Optional)
                </span>
              </label>

              <div className="rounded-2xl border border-blue-400/20 bg-blue-500/[0.035] p-4 sm:p-5">
                {!imagePreview ? (
                  <label
                    htmlFor="appliance-image"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-blue-400/30 px-5 py-10 text-center transition hover:border-blue-400/70 hover:bg-blue-500/[0.06]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-3xl">
                      📷
                    </div>

                    <p className="mt-4 text-sm font-semibold">
                      {bn ? "ছবি নির্বাচন করুন" : "Upload an appliance photo"}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      {bn
                        ? "ক্লিক করে ছবি নির্বাচন করুন"
                        : "Click to browse or use your camera"}
                    </p>

                    <p className="mt-3 text-[10px] text-gray-600">
                      JPG, PNG, WEBP · MAX 5 MB
                    </p>
                  </label>
                ) : (
                  <div>
                    <div className="overflow-hidden rounded-xl border border-blue-400/20 bg-black/30">
                      <img
                        src={imagePreview}
                        alt="Selected appliance"
                        className="max-h-72 w-full object-contain"
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {imageFile?.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {imageFile
                            ? `${(imageFile.size / (1024 * 1024)).toFixed(2)} MB`
                            : ""}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setImageFile(null);
                          setImageError("");
                        }}
                        className="rounded-xl border border-red-400/20 px-3 py-2 text-xs text-red-300 hover:bg-red-500/10"
                      >
                        {bn ? "ছবি সরান" : "Remove Image"}
                      </button>
                    </div>
                  </div>
                )}

                <input
                  id="appliance-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  capture="environment"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (!file) return;

                    const allowed = [
                      "image/jpeg",
                      "image/png",
                      "image/webp",
                    ];

                    if (!allowed.includes(file.type)) {
                      setImageError(
                        bn
                          ? "JPG, PNG অথবা WEBP ছবি নির্বাচন করুন।"
                          : "Select a JPG, PNG or WEBP image."
                      );

                      event.target.value = "";
                      return;
                    }

                    if (file.size > 5 * 1024 * 1024) {
                      setImageError(
                        bn
                          ? "ছবির আকার ৫ MB-এর কম হতে হবে।"
                          : "Image size must be less than 5 MB."
                      );

                      event.target.value = "";
                      return;
                    }

                    setImageError("");
                    setImageFile(file);
                    event.target.value = "";
                  }}
                />

                {imageError && (
                  <p role="alert" className="mt-3 text-xs text-red-300">
                    {imageError}
                  </p>
                )}

                <p className="mt-3 text-[10px] leading-5 text-gray-600">
                  {bn
                    ? "এই সংস্করণে ছবি শুধু preview হবে। AI-তে পাঠানো হচ্ছে না।"
                    : "In this version, the image is previewed locally and is not sent to AI."}
                </p>
              </div>
            </div>

            {/* Safety Notice */}
            <div className="mb-7 rounded-2xl border border-amber-400/15 bg-amber-400/[0.045] p-4">
              <div className="flex gap-3">
                <span className="text-xl">⚠️</span>

                <div>
                  <p className="text-sm font-semibold text-amber-200">
                    {bn ? "নিরাপত্তা সতর্কতা" : "Safety Notice"}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-gray-400">
                    {bn
                      ? "ধোঁয়া, স্পার্ক, পোড়া গন্ধ বা বৈদ্যুতিক ঝুঁকি থাকলে যন্ত্র ব্যবহার বন্ধ করুন। নিজে যন্ত্র খুলে মেরামত করবেন না।"
                      : "Stop using the appliance if you notice smoke, sparks, burning smells, or electrical hazards. Do not open or repair internal components yourself."}
                  </p>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="blue-gradient blue-glow w-full rounded-xl px-6 py-4 font-semibold transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? bn
                  ? "AI বিশ্লেষণ করছে..."
                  : "AI is analyzing..."
                : bn
                  ? "AI দিয়ে সমস্যা বিশ্লেষণ করুন →"
                  : "Analyze with AI →"}
            </button>

            {loading && (
              <div className="mt-5 flex items-center justify-center gap-3 text-sm text-cyan-300">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />

                {bn
                  ? "অনুগ্রহ করে অপেক্ষা করুন..."
                  : "Please wait while AI prepares your report..."}
              </div>
            )}

            {message && (
              <p
                role="status"
                className="mt-5 rounded-xl border border-blue-400/20 bg-blue-500/[0.08] p-4 text-sm leading-6 text-blue-100"
              >
                {message}
              </p>
            )}
          </form>

          {/* AI Report */}
          {report && (
            <section className="glass mt-8 rounded-3xl p-5 sm:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[3px] text-blue-300">
                    FIXMATE AI REPORT
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {bn ? "আপনার ডায়াগনসিস রিপোর্ট" : "Diagnosis Report"}
                  </h2>
                </div>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-2 text-xs text-emerald-300">
                  ● {bn ? "সম্পন্ন" : "Complete"}
                </span>
              </div>

              <div className="mb-7 rounded-2xl border border-blue-400/20 bg-blue-500/[0.07] p-5">
                <h3 className="mb-3 text-sm font-semibold text-blue-200">
                  {bn ? "সমস্যার সারাংশ" : "Problem Summary"}
                </h3>

                <p className="text-sm leading-7 text-gray-200">
                  {report.problem_summary}
                </p>
              </div>

              <div className="space-y-7">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h3
                      className={`mb-3 flex items-center gap-2 text-sm font-bold ${section.color}`}
                    >
                      <span>{section.icon}</span>
                      {section.title}
                    </h3>

                    {section.items?.length ? (
                      <ul className="space-y-3">
                        {section.items.map((item, index) => (
                          <li
                            key={index}
                            className="flex gap-3 text-sm leading-7 text-gray-300"
                          >
                            <span className="text-gray-600">
                              {index + 1}.
                            </span>

                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500">
                        {bn
                          ? "কোনো তথ্য দেওয়া হয়নি।"
                          : "No information provided."}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-amber-400/15 bg-amber-400/[0.045] p-4">
                <p className="text-sm font-semibold text-amber-200">
                  {report.professional_help_needed
                    ? bn
                      ? "পেশাদার টেকনিশিয়ানের সাহায্য প্রয়োজন"
                      : "Professional Assistance Recommended"
                    : bn
                      ? "পরবর্তী পদক্ষেপ অনুসরণ করুন"
                      : "Follow the Recommended Next Steps"}
                </p>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  {bn
                    ? "এই রিপোর্ট সম্ভাব্য কারণ বিশ্লেষণ করে। এটি নিশ্চিত রোগ নির্ণয় বা মেরামতের নির্দেশনা নয়। বৈদ্যুতিক ঝুঁকি থাকলে দূরে থাকুন এবং যোগ্য টেকনিশিয়ানের সাহায্য নিন।"
                    : "This report analyzes possible causes. It is not a confirmed diagnosis or repair instruction. Stay away if an electrical hazard is present and seek qualified professional help."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReport(null);
                  setMessage("");
                  setSymptoms("");
                  setErrorCode("");
                  setImageFile(null);
                  setImageError("");
                }}
                className="mt-7 w-full rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:border-blue-400/40 hover:text-white"
              >
                {bn
                  ? "নতুন সমস্যা বিশ্লেষণ করুন"
                  : "Analyze Another Problem"}
              </button>
            </section>
          )}

          <p className="mt-7 text-center text-[10px] text-gray-600">
            FixMate AI provides informational assistance, not a confirmed repair diagnosis.
          </p>
        </div>
      </div>
    </main>
  );
}
