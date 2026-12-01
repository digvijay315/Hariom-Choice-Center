import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import { SHOP } from "../data/siteData.js";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("भारतीय स्टेट बैंक (SBI) खाता / जमा-निकासी");
  const [message, setMessage] = useState("");

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    const text = `नमस्ते वीरेंद्र जी,%0Aमेरा नाम: ${encodeURIComponent(name)}%0Aमोबाइल: ${encodeURIComponent(phone)}%0Aसेवा: ${encodeURIComponent(service)}%0Aविवरण: ${encodeURIComponent(message || "कृपया जानकारी दें।")}`;
    window.open(`https://wa.me/${SHOP.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div>
      <PageHeader
        badge="📞 संपर्क करें"
        title="हरिओम चॉइस सेंटर एवं SBI कियोस्क मंगला"
        subtitle="🙏 एक बार सेवा का अवसर अवश्य दें — हम आपकी सेवा में सदैव तत्पर हैं!"
      />

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          {/* Left: Address & Direct Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal>
              <div className="glass-card space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={SHOP.ownerImage}
                    alt={SHOP.owner}
                    className="h-16 w-16 rounded-2xl object-cover border-2 border-emerald-500/40"
                  />
                  <div>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">संचालक</p>
                    <h2 className="font-heading text-xl font-extrabold text-slate-900 dark:text-white">
                      {SHOP.owner}
                    </h2>
                    <p className="text-xs text-slate-500">{SHOP.name}</p>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-500 uppercase">हमारा पता</p>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                        {SHOP.address}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                    <Phone className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-500 uppercase">मोबाइल नंबर</p>
                      <div className="flex flex-wrap gap-3 mt-1">
                        <a href={`tel:${SHOP.phone1}`} className="font-extrabold text-brand-600 dark:text-emerald-400 hover:underline">
                          📞 {SHOP.phone1}
                        </a>
                        <a href={`tel:${SHOP.phone2}`} className="font-extrabold text-brand-600 dark:text-emerald-400 hover:underline">
                          📞 {SHOP.phone2}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                    <Mail className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-500 uppercase">ईमेल (Email)</p>
                      <a href={`mailto:${SHOP.email}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:underline">
                        {SHOP.email}
                      </a>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                    <Clock className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-xs text-slate-500 uppercase">खुलने का समय</p>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                        {SHOP.timings}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="glass-card p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <MessageCircle className="h-6 w-6 text-emerald-500" />
                    <span>सीधे WhatsApp पर संदेश भेजें</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    अपना नाम और कार्य चुनें — आपका संदेश सीधे वीरेंद्र कुमार यादव जी के WhatsApp पर खुल जाएगा।
                  </p>
                </div>

                <form onSubmit={handleWhatsAppSend} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        आपका नाम *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="जैसे: रमेश कुमार"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        मोबाइल नंबर *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10 अंकों का मोबाइल नंबर"
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      किस कार्य की जानकारी चाहिए?
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="input"
                    >
                      <option>भारतीय स्टेट बैंक (SBI) खाता / जमा-निकासी</option>
                      <option>जीवन ज्योति / सुरक्षा बीमा / अटल पेंशन योजना</option>
                      <option>राशन कार्ड बनाना / नाम जोड़ना / काटना</option>
                      <option>पैन कार्ड / आधार / आयुष्मान / ई-श्रम / वोटर / श्रमिक कार्ड</option>
                      <option>जाति / निवास / आय / विवाह / जन्म-मृत्यु प्रमाण पत्र</option>
                      <option>एग्रीस्टेक / बी-1, पी-2, नक्शा, खसरा / पीएम किसान</option>
                      <option>पासपोर्ट फोटो / ट्रेन टिकट / मोबाइल रिचार्ज / नया सिम</option>
                      <option>वेबसाइट डिज़ाइन / कस्टम सॉफ्टवेयर / मोबाइल ऐप (IT Services)</option>
                      <option>डिजिटल मार्केटिंग / SEO / सोशल मीडिया / ग्राफिक डिज़ाइन</option>
                      <option>अन्य ऑनलाइन कार्य</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      संदेश / विवरण (वैकल्पिक)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="अपने कार्य से संबंधित कोई भी जानकारी यहाँ लिखें..."
                      className="input"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 text-sm font-bold">
                    <Send className="h-4 w-4" />
                    <span>WhatsApp पर संदेश भेजें</span>
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
