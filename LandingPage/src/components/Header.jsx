import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MENU_LINKS, SHOP } from "../data/siteData.js";
import ThemeToggle from "./ThemeToggle.jsx";
import Logo from "./Logo.jsx";
import { Menu, X, Phone, Sparkles, MessageCircle } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 20);
      setProgress(total > 0 ? (y / total) * 100 : 0);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `relative px-3.5 py-2 text-sm font-semibold transition-all duration-200 rounded-xl ${
      isActive
        ? "text-brand-600 dark:text-brand-400 bg-brand-50/90 dark:bg-brand-500/10"
        : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#030712]/90"
          : "bg-white/60 dark:bg-[#030712]/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-brand-700 via-emerald-600 to-electric-600 px-4 py-1.5 text-center text-xs font-medium text-white">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> {SHOP.subName}
          </span>
          <span className="hidden sm:inline">
            यहाँ सभी प्रकार के बैंकिंग, बीमा, दस्तावेज एवं ऑनलाइन कार्य किए जाते हैं!
          </span>
          <a
            href={`tel:${SHOP.phone1}`}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-emerald-100"
          >
            <Phone className="h-3 w-3" /> {SHOP.phone1}
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to="/" className="min-w-0">
          <Logo size="md" />
        </Link>

        {/* 5 Desktop Navigation Menus */}
        <nav className="hidden items-center gap-1 lg:flex">
          {MENU_LINKS.map((m) => (
            <NavLink key={m.path} to={m.path} className={linkClass} end={m.path === "/"}>
              {m.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />

          <a
            href={`tel:${SHOP.phone1}`}
            className="hidden sm:inline-flex btn-outline py-2 px-3.5 text-xs"
          >
            <Phone className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
            <span>{SHOP.phone1}</span>
          </a>

          <a
            href={`https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(
              "नमस्ते वीरेंद्र जी, मुझे हरिओम चॉइस सेंटर से ऑनलाइन सेवा के बारे में जानकारी चाहिए।"
            )}`}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex btn-primary py-2 px-4 text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#060b14] px-4 py-4 space-y-2">
          {MENU_LINKS.map((m) => (
            <NavLink
              key={m.path}
              to={m.path}
              end={m.path === "/"}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive
                    ? "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                    : "text-slate-700 dark:text-slate-300"
                }`
              }
            >
              {m.label}
            </NavLink>
          ))}
          <div className="pt-2 flex gap-2">
            <a href={`tel:${SHOP.phone1}`} className="btn-outline flex-1 py-2.5 text-xs">
              <Phone className="h-3.5 w-3.5" /> कॉल करें
            </a>
            <a
              href={`https://wa.me/${SHOP.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex-1 py-2.5 text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Scroll Progress Line */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-brand-500 via-emerald-400 to-electric-500 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
