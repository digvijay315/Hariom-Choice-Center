import { Link } from "react-router-dom";
import { SHOP, MENU_LINKS } from "../data/siteData.js";
import Logo from "./Logo.jsx";
import { Phone, Mail, MapPin, ShieldCheck, CheckCircle2, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-[#060911] backdrop-blur-md overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-brand-600/5 dark:bg-electric-600/10 blur-[120px]" />

      <div className="container-x py-14 lg:py-16 relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Owner */}
          <div className="min-w-0 lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex">
              <Logo size="lg" />
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              <strong>{SHOP.name}</strong> एवं <strong>{SHOP.subName}</strong> — ग्राम मंगला और आसपास के सभी नागरिकों के लिए बैंकिंग, सरकारी दस्तावेज, किसान व सभी ऑनलाइन कार्यों का विश्वसनीय केंद्र।
            </p>

            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                SBI अधिकृत कियोस्क
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-500" />
                CSC चॉइस सेंटर
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{SHOP.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {SHOP.owner} —{" "}
                  <a href={`tel:${SHOP.phone1}`} className="font-bold hover:underline">
                    {SHOP.phone1}
                  </a>
                  ,{" "}
                  <a href={`tel:${SHOP.phone2}`} className="font-bold hover:underline">
                    {SHOP.phone2}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-600 dark:text-emerald-400 shrink-0" />
                <a href={`mailto:${SHOP.email}`} className="hover:underline">
                  {SHOP.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-600 dark:text-emerald-400 shrink-0" />
                <span>{SHOP.timings}</span>
              </div>
            </div>
          </div>

          {/* Quick Menus */}
          <div className="min-w-0 lg:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              मुख्य मेनू
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {MENU_LINKS.map((m) => (
                <li key={m.path}>
                  <Link
                    to={m.path}
                    className="hover:text-brand-600 dark:hover:text-emerald-400 transition font-medium"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services Summary */}
          <div className="min-w-0 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 dark:border-white/10 dark:bg-white/[0.03] space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={SHOP.ownerImage}
                  alt={SHOP.owner}
                  className="h-14 w-14 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-sm"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    संचालक / कियोस्क प्रभारी
                  </p>
                  <p className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
                    {SHOP.owner}
                  </p>
                  <p className="text-xs text-slate-500">🙏 एक बार सेवा का अवसर अवश्य दें।</p>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <a href={`tel:${SHOP.phone1}`} className="btn-primary flex-1 py-2.5 text-xs">
                  <Phone className="h-3.5 w-3.5" /> कॉल करें
                </a>
                <Link to="/contact" className="btn-outline flex-1 py-2.5 text-xs">
                  लोकेशन देखें
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {SHOP.name} – मंगला। सर्वाधिकार सुरक्षित।</p>
          <p>ग्राम मंगला, पोस्ट पासीद, तहसील बिल्हा, जिला बिलासपुर (छ.ग.)</p>
        </div>
      </div>
    </footer>
  );
}
