import { SHOP } from "../data/siteData.js";

export default function Logo({ size = "md", showSub = true }) {
  const boxSize = size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const titleSize = size === "lg" ? "text-xl" : "text-base sm:text-lg";

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} rounded-2xl bg-gradient-to-tr from-emerald-600 via-brand-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/25 shrink-0`}
      >
        <img
          src="/favicon.svg"
          alt={SHOP.name}
          className="h-full w-full rounded-[14px] object-cover"
        />
      </div>
      <div className="min-w-0 leading-tight">
        <div className="flex items-center gap-1.5">
          <span className={`font-heading font-extrabold tracking-tight text-slate-900 dark:text-white ${titleSize} truncate`}>
            हरिओम <span className="text-gradient">चॉइस सेंटर</span>
          </span>
        </div>
        {showSub && (
          <p className="text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400 tracking-wide truncate">
            SBI कियोस्क • मंगला (बिल्हा)
          </p>
        )}
      </div>
    </div>
  );
}
