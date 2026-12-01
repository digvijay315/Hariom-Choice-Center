import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import {
  SHOP,
  HERO_TRADES,
  HERO_BACKGROUNDS,
  SERVICE_CATEGORIES,
  STATS,
  FAQS,
} from "../data/siteData.js";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Phone,
  MessageCircle,
  MapPin,
  Landmark,
  FileText,
  Sprout,
  Camera,
  Code2,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [bgIndex, setBgIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 3000);
    return () => clearInterval(bgTimer);
  }, []);

  useEffect(() => {
    if (!autoRotate) return;
    const tabTimer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % HERO_TRADES.length);
    }, 6500);
    return () => clearInterval(tabTimer);
  }, [autoRotate]);

  const currentTrade = HERO_TRADES[activeTab];

  const getCategoryIcon = (id) => {
    switch (id) {
      case "banking":
        return <Landmark className="h-6 w-6 text-emerald-500" />;
      case "govt-docs":
        return <FileText className="h-6 w-6 text-purple-500" />;
      case "farmer-land":
        return <Sprout className="h-6 w-6 text-amber-500" />;
      case "it-services":
        return <Code2 className="h-6 w-6 text-indigo-500" />;
      default:
        return <Camera className="h-6 w-6 text-blue-500" />;
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION (Same Theme & Sliding Background as BillSaathi) */}
      <section className="relative min-h-[85vh] flex items-center py-16 sm:py-24 overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0">
          {HERO_BACKGROUNDS.map((bg, idx) => (
            <div
              key={bg.label}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === bgIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={bg.src}
                alt={bg.label}
                className="h-full w-full object-cover animate-heroZoom"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/85 to-emerald-950/85 backdrop-blur-[2px]" />
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-500/20 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-electric-500/20 blur-[120px]" />
        </div>

        <div className="container-x relative z-10 grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 items-center">
          {/* Left Content */}
          <div className="min-w-0 w-full lg:col-span-6 space-y-6 text-white">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="break-words">🌟 {SHOP.name} • {SHOP.subName}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] text-white">
              बैंकिंग, सरकारी कार्ड एवं{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
                ऑनलाइन व IT सेवाएँ
              </span>{" "}
              एक ही जगह!
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
              भारतीय स्टेट बैंक (SBI) खाता व जमा-निकासी, जीवन ज्योति/सुरक्षा बीमा, राशन कार्ड, पैन, आधार, आयुष्मान, ई-श्रम, एग्रीस्टेक, बी-1/पी-2/खसरा, ट्रेन टिकट, फोटो के साथ वेबसाइट, कस्टम सॉफ्टवेयर, मोबाइल ऐप व डिजिटल मार्केटिंग की विश्वसनीय सुविधा।
            </p>

            {/* Owner & Location Badge */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md w-full max-w-xl">
              <img
                src={SHOP.ownerImage}
                alt={SHOP.owner}
                className="h-14 w-14 rounded-xl object-cover border-2 border-emerald-400/60 shrink-0"
              />
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-bold text-white text-sm">{SHOP.owner} (संचालक)</p>
                <p className="text-emerald-200 flex items-center gap-1 mt-0.5 min-w-0">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{SHOP.address}</span>
                </p>
                <p className="text-slate-300 mt-0.5 flex items-center gap-1 min-w-0">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span className="truncate">{SHOP.timings}</span>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${SHOP.phone1}`}
                className="btn-primary px-6 py-3.5 text-sm shadow-glow"
              >
                <Phone className="h-4 w-4" />
                <span>कॉल करें: {SHOP.phone1}</span>
              </a>

              <a
                href={`https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(
                  "नमस्ते वीरेंद्र जी, मुझे हरिओम चॉइस सेंटर मंगला से सेवा की जानकारी चाहिए।"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn bg-white text-slate-900 hover:bg-emerald-50 px-6 py-3.5 text-sm font-bold shadow-xl"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>WhatsApp संपर्क</span>
              </a>

              <Link
                to="/services"
                className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20 px-5 py-3.5 text-sm backdrop-blur-md"
              >
                <span>सभी सेवाएँ देखें</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive 3D Showcase Card */}
          <div className="min-w-0 w-full lg:col-span-6 perspective-stage">
            {/* Switch Tabs */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {HERO_TRADES.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(idx);
                    setAutoRotate(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    activeTab === idx
                      ? "bg-white text-slate-900 shadow-lg"
                      : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/15"
                  }`}
                >
                  {t.tab}
                </button>
              ))}
            </div>

            <div className="card-3d-tilt rounded-3xl border border-white/20 bg-white/95 dark:bg-slate-900/95 p-4 sm:p-5 shadow-2xl space-y-4">
              <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden">
                <img
                  src={currentTrade.image}
                  alt={currentTrade.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow">
                    {currentTrade.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold shadow">
                    {currentTrade.metric}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs text-emerald-300 font-semibold">{currentTrade.tagline}</p>
                  <h3 className="text-lg font-extrabold text-white">{currentTrade.title}</h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {currentTrade.desc}
              </p>

              <div className="space-y-2">
                {currentTrade.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 text-xs"
                  >
                    <span className="min-w-0 font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span className="break-words">{item.name}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-[10.5px] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="border-y border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 py-10">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <Reveal key={s.label}>
              <div className="space-y-1">
                <p className="font-heading text-3xl sm:text-4xl font-extrabold text-gradient">{s.value}</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. ALL 4 SERVICE PILLARS */}
      <section className="section">
        <div className="container-x space-y-12">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100/80 px-3.5 py-1 text-xs font-bold text-brand-700 dark:bg-electric-500/10 dark:text-electric-300">
                <ShieldCheck className="h-3.5 w-3.5" /> हमारी प्रमुख सेवाएँ
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold">
                ग्राम मंगला का संपूर्ण <span className="text-gradient">डिजिटल, बैंकिंग एवं IT सेवा केंद्र</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                बैंक खाते, राशन कार्ड, किसान पंजीयन व प्रमाण पत्र से लेकर वेबसाइट, कस्टम सॉफ्टवेयर, मोबाइल ऐप और डिजिटल मार्केटिंग तक—हर सेवा उपलब्ध।
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isFeaturedWide =
                SERVICE_CATEGORIES.length % 2 === 1 && idx === SERVICE_CATEGORIES.length - 1;
              return (
              <Reveal
                key={cat.id}
                delay={idx * 80}
                className={isFeaturedWide ? "md:col-span-2" : ""}
              >
                <div className="glass-card glass-card-hover h-full flex flex-col justify-between space-y-5 p-4 sm:p-6">
                  <div className="space-y-4">
                    <div className={`image-zoom-container ${isFeaturedWide ? "h-48 md:h-56" : "h-48"}`}>
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="image-zoom-img h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow">
                        {cat.badge}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 shrink-0">
                        {getCategoryIcon(cat.id)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-extrabold text-slate-900 dark:text-white">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{cat.subtitle}</p>
                      </div>
                    </div>

                    <ul className={`pt-1 ${isFeaturedWide ? "grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2" : "space-y-2"}`}>
                      {cat.services.map((srv) => (
                        <li
                          key={srv.name}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{srv.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      to="/services"
                      className="text-xs font-bold text-brand-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <span>आवश्यक दस्तावेज़ देखें</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(
                        `नमस्ते वीरेंद्र जी, मुझे "${cat.title}" के बारे में जानकारी चाहिए।`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 flex items-center gap-1"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                      <span>पूछें</span>
                    </a>
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION */}
      <section className="section bg-slate-100/70 dark:bg-white/[0.02] border-y border-slate-200/70 dark:border-white/5">
        <div className="container-x max-w-3xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              अक्सर पूछे जाने वाले सवाल (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              दस्तावेज़ और सेवाओं से जुड़ी आम जानकारी
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <div
                key={item.q}
                className="glass-card p-4 sm:p-5 cursor-pointer"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.q}</h3>
                  {openFaq === idx ? (
                    <ChevronUp className="h-4 w-4 text-emerald-500 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                </div>
                {openFaq === idx && (
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-white/10 pt-3">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <CtaBanner />
    </div>
  );
}
