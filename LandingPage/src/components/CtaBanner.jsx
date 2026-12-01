import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import { SHOP } from "../data/siteData.js";
import { Phone, MessageCircle, Sparkles, CheckCircle2, MapPin } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="section relative overflow-hidden">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-electric-800 px-6 py-14 text-center text-white shadow-2xl shadow-brand-900/30 sm:px-12 lg:py-16 border border-white/20">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-electric-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand-400/30 blur-3xl" />

            <div className="relative mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md border border-white/20">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" /> आपकी सेवा में सदैव तत्पर!
              </span>

              <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                किसी भी बैंकिंग, ऑनलाइन या IT कार्य के लिए{" "}
                <span className="bg-gradient-to-r from-white via-emerald-100 to-amber-200 bg-clip-text text-transparent">
                  आज ही पधारें!
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-emerald-100/90 flex items-center justify-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                <span>{SHOP.address}</span>
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <a
                  href={`tel:${SHOP.phone1}`}
                  className="btn inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-xl transition hover:bg-slate-100"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  <span>कॉल करें: {SHOP.phone1}</span>
                </a>
                <a
                  href={`https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(
                    "नमस्ते वीरेंद्र जी, मुझे ऑनलाइन कार्य / बैंकिंग सेवा की जानकारी चाहिए।"
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp पर पूछें</span>
                </a>
                <Link
                  to="/services"
                  className="btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-slate-950/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-950/50"
                >
                  सभी सेवाएँ देखें
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-emerald-100/90">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>तुरंत ऑनलाइन आवेदन</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>SBI अधिकृत कियोस्क</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>संपर्क: {SHOP.owner} ({SHOP.phone2})</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
