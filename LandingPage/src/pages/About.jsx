import PageHeader from "../components/PageHeader.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import Reveal from "../components/Reveal.jsx";
import { SHOP } from "../data/siteData.js";
import { Phone, Mail, MapPin, Award, HeartHandshake, ShieldCheck, Clock } from "lucide-react";

export default function About() {
  return (
    <div>
      <PageHeader
        badge="🌟 हमारा परिचय"
        title="हरिओम चॉइस सेंटर – मंगला"
        subtitle="ग्राम मंगला, पोस्ट पासीद, तहसील बिल्हा, जिला बिलासपुर (छत्तीसगढ़) का भरोसेमंद डिजिटल एवं SBI कियोस्क केंद्र।"
      />

      <section className="section">
        <div className="container-x space-y-12">
          {/* Owner Spotlight */}
          <Reveal>
            <div className="glass-card p-6 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-emerald-500 to-electric-500 opacity-30 blur-lg" />
                  <img
                    src={SHOP.ownerImage}
                    alt={SHOP.owner}
                    className="relative h-72 w-64 rounded-3xl object-cover border-4 border-white dark:border-slate-800 shadow-2xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/20">
                  <Award className="h-3.5 w-3.5" /> केंद्र संचालक एवं SBI कियोस्क प्रभारी
                </span>

                <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  {SHOP.owner}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>{SHOP.name}</strong> और <strong>{SHOP.subName}</strong> की स्थापना इस उद्देश्य से की गई है कि ग्राम मंगला, पासीद और आसपास के सभी ग्रामवासियों को बैंक के चक्कर न काटने पड़ें और सभी सरकारी व ऑनलाइन कार्य गाँव में ही पूरी ईमानदारी और तेज़ी से हो सकें।
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{SHOP.address}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{SHOP.timings}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="font-bold">{SHOP.phone1}, {SHOP.phone2}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{SHOP.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3 Commitments */}
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "विश्वसनीय व पारदर्शी कार्य",
                desc: "हर आवेदन, बैंकिंग रसीद और सरकारी दस्तावेज़ की पक्की रसीद और सटीक जानकारी दी जाती है।",
              },
              {
                icon: HeartHandshake,
                title: "किसानों व बुजुर्गों के लिए विशेष सहयोग",
                desc: "पेंशन निकासी, पीएम किसान e-KYC और बीमा योजनाओं में हर नागरिक की विनम्र सहायता।",
              },
              {
                icon: Award,
                title: "एक ही छत के नीचे सभी सुविधाएँ",
                desc: "फोटो से लेकर बैंक खाता, राशन कार्ड, B-1/खसरा, सिम कार्ड और ट्रेन टिकट तक सब कुछ यहीं उपलब्ध।",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="glass-card glass-card-hover h-full space-y-3">
                    <div className="h-11 w-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
