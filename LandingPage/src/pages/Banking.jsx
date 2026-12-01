import PageHeader from "../components/PageHeader.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import Reveal from "../components/Reveal.jsx";
import { SHOP } from "../data/siteData.js";
import { Landmark, ShieldCheck, Wallet, HeartHandshake, Sprout, FileSpreadsheet, CheckCircle2, Phone } from "lucide-react";

const BANKING_CARDS = [
  {
    icon: Landmark,
    title: "भारतीय स्टेट बैंक (SBI) नया खाता खोलना",
    desc: "आधार कार्ड और बायोमेट्रिक के ज़रिए कुछ ही मिनटों में बिना बैंक की लंबी कतार के नया बचत खाता खोलें।",
    points: ["तुरंत खाता नंबर व पासबुक सेवा", "जीरो बैलेंस / बचत खाता विकल्प", "DBT / सरकारी योजना लाभ हेतु लिंक"],
  },
  {
    icon: Wallet,
    title: "पैसा जमा एवं निकासी (AePS / BC Point)",
    desc: "अंगूठे के निशान (आधार पे) या एटीएम कार्ड से किसी भी बैंक के खाते से सुरक्षित पैसा जमा और निकासी करें।",
    points: ["SBI व सभी बैंकों से आधार निकासी", "तुरंत कैश रसीद व बैलेंस जांच", "मनी ट्रांसफर सुविधा"],
  },
  {
    icon: HeartHandshake,
    title: "जीवन ज्योति, सुरक्षा बीमा व अटल पेंशन",
    desc: "सरकार की सबसे भरोसेमंद बीमा और पेंशन योजनाओं में आज ही पंजीयन करवाएं।",
    points: [
      "प्रधानमंत्री जीवन ज्योति बीमा योजना (₹2 लाख जीवन बीमा)",
      "प्रधानमंत्री सुरक्षा बीमा योजना (₹2 लाख दुर्घटना बीमा)",
      "अटल पेंशन योजना (60 वर्ष के बाद ₹1,000 - ₹5,000 मासिक पेंशन)",
    ],
  },
  {
    icon: Sprout,
    title: "किसान एवं भूमि डिजिटल सेवाएँ",
    desc: "किसानों के लिए सभी कृषि योजनाएँ और जमीन के सरकारी कागजात तुरंत प्राप्त करें।",
    points: [
      "एग्रीस्टेक (Agristack Farmer Registry)",
      "बी-1, पी-2, नक्शा एवं खसरा प्रिंट",
      "पीएम किसान सम्मान निधि e-KYC व स्टेटस जांच",
    ],
  },
];

export default function Banking() {
  return (
    <div>
      <PageHeader
        badge="🏦 SBI ग्राहक सेवा केंद्र – मंगला"
        title="भारतीय स्टेट बैंक (SBI) कियोस्क व किसान योजनाएँ"
        subtitle="गाँव में ही सुरक्षित बैंकिंग, सरकारी बीमा, पेंशन और कृषि भू-अभिलेख की संपूर्ण सुविधा।"
      />

      <section className="section">
        <div className="container-x space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            {BANKING_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={i * 80}>
                  <div className="glass-card glass-card-hover h-full space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-heading text-lg font-extrabold text-slate-900 dark:text-white">
                        {card.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.desc}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="glass-card border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/20 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-4 w-4" /> सुरक्षित लेनदेन की गारंटी
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  बैंक खाता या बीमा योजना से जुड़ी किसी भी सहायता के लिए संपर्क करें
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <FileSpreadsheet className="h-4 w-4 inline mr-1 text-emerald-600" />
                  आधार कार्ड और मूल मोबाइल नंबर साथ लाना आवश्यक है।
                </p>
              </div>
              <a href={`tel:${SHOP.phone1}`} className="btn-primary px-6 py-3.5 text-sm shrink-0">
                <Phone className="h-4 w-4" />
                <span>{SHOP.owner}: {SHOP.phone1}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
