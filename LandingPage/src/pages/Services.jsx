import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import Reveal from "../components/Reveal.jsx";
import { SERVICE_CATEGORIES, SHOP } from "../data/siteData.js";
import { Search, CheckCircle2, FileCheck, MessageCircle, Phone } from "lucide-react";

export default function Services() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const filteredCategories = SERVICE_CATEGORIES.filter(
    (c) => selectedCat === "all" || c.id === selectedCat
  )
    .map((c) => ({
      ...c,
      services: c.services.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.docs.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((c) => c.services.length > 0);

  return (
    <div>
      <PageHeader
        badge="📋 संपूर्ण डिजिटल सेवा सूची"
        title="हरिओम चॉइस सेंटर की सभी सेवाएँ"
        subtitle="सभी बैंकिंग, सरकारी दस्तावेज, किसान/भूमि रिकॉर्ड, ऑनलाइन सेवाओं एवं IT (वेबसाइट, सॉफ्टवेयर, ऐप, डिजिटल मार्केटिंग) की संपूर्ण सूची।"
      />

      <section className="section">
        <div className="container-x space-y-8">
          {/* Search & Category Tabs */}
          <div className="glass-card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="सेवा खोजें (जैसे: राशन कार्ड, पैन कार्ड, SBI, वेबसाइट, सॉफ्टवेयर, ऐप, मार्केटिंग)..."
                className="input pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCat("all")}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCat === "all"
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300"
                }`}
              >
                सभी श्रेणियाँ
              </button>
              {SERVICE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCat(c.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                    selectedCat === c.id
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {c.badge}
                </button>
              ))}
            </div>
          </div>

          {/* Categories & Services */}
          <div className="space-y-10">
            {filteredCategories.map((cat) => (
              <Reveal key={cat.id}>
                <div className="glass-card space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/70 dark:border-white/10">
                    <div>
                      <span className="text-xs font-bold text-brand-600 dark:text-emerald-400">
                        {cat.badge}
                      </span>
                      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        {cat.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500">{cat.subtitle}</p>
                    </div>
                    <a
                      href={`tel:${SHOP.phone1}`}
                      className="btn-outline py-2 px-4 text-xs self-start"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-500" /> पूछताछ: {SHOP.phone1}
                    </a>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.services.map((srv) => (
                      <div
                        key={srv.name}
                        className="p-4 rounded-2xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between gap-3 hover:border-emerald-500/40 transition"
                      >
                        <div className="space-y-2">
                          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{srv.name}</span>
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                            <FileCheck className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>
                              <strong>जरूरी दस्तावेज़:</strong> {srv.docs}
                            </span>
                          </p>
                        </div>

                        <a
                          href={`https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(
                            `नमस्ते वीरेंद्र जी, मुझे "${srv.name}" सेवा करवानी है। कृपया समय व जानकारी बताएं।`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 pt-1"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp पर आवेदन पूछें →</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            {filteredCategories.length === 0 && (
              <div className="glass-card text-center py-12 text-sm text-slate-500">
                इस नाम से कोई सेवा नहीं मिली। कृपया &quot;सभी श्रेणियाँ&quot; चुनें या सीधे <strong>{SHOP.phone1}</strong> पर कॉल करें।
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
