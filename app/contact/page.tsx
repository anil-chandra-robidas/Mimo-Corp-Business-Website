"use client";

import Link from "next/link";
import { HiMail, HiPhone, HiLocationMarker, HiClock, HiChat, HiChevronDown } from "react-icons/hi";
import ContactForm from "../components/ContactForm";
import { useState } from "react";
import PageHero from "../components/PageHero";

const contactInfo = [
  { icon: HiMail, label: "Email", value: "hello@mimocorp.com", href: "mailto:hello@mimocorp.com" },
  { icon: HiPhone, label: "Phone", value: "(415) 555-1234", href: "tel:+14155551234" },
  { icon: HiLocationMarker, label: "Office", value: "123 Business Ave, San Francisco, CA 94102", href: "#" },
];

const officeHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM PST" },
  { day: "Saturday", hours: "10:00 AM - 2:00 PM PST" },
  { day: "Sunday", hours: "Closed" },
];

const socialLinks = [
  { name: "LinkedIn", url: "#" },
  { name: "Twitter / X", url: "#" },
  { name: "GitHub", url: "#" },
  { name: "Dribbble", url: "#" },
];

const faqs = [
  { q: "How long does a typical project take?", a: "It depends on scope and complexity. A standard website takes 4-8 weeks. A custom web application typically takes 8-16 weeks." },
  { q: "What is your pricing model?", a: "We offer both fixed-price and time-and-materials models. Most projects start with a fixed-price quote based on defined scope." },
  { q: "Do you work with startups?", a: "Absolutely. We have packages designed for early-stage companies and have helped dozens of startups build their MVPs." },
  { q: "What happens after the project launches?", a: "We include 30-90 days of post-launch support. After that, we offer monthly retainer packages for ongoing maintenance." },
  { q: "Can you work with our existing team?", a: "Yes. We frequently augment in-house teams with our specialists in dedicated sprints or embedded roles." },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="pt-24">
      <PageHero
        badge="Get in Touch"
        title="Let's Start a Conversation"
        description="Have a project in mind or just want to say hello? We'd love to hear from you. Fill out the form and we'll respond within 24 hours."
        breadcrumbs={[{ label: "Contact" }]}
        visual="contact"
      />

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Info</h2>
                <p className="text-slate-500">Reach out through any of these channels or use the form.</p>
              </div>
              {contactInfo.map((item) => (
                <a key={item.label} href={item.href} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="text-sm text-slate-500 group-hover:text-blue-600 transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <HiClock size={18} className="text-blue-600" />
                  <h3 className="font-bold text-slate-900 text-sm">Office Hours</h3>
                </div>
                <div className="space-y-2">
                  {officeHours.map((oh) => (
                    <div key={oh.day} className="flex justify-between text-sm">
                      <span className="text-slate-500">{oh.day}</span>
                      <span className="text-slate-700 font-semibold">{oh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <HiChat size={18} className="text-blue-600" />
                  <h3 className="font-bold text-slate-900 text-sm">Follow Us</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((s) => (
                    <a key={s.name} href={s.url} className="px-4 py-2 rounded-full bg-white text-slate-600 text-xs font-semibold border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all">
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="w-full h-48 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                <p className="text-sm text-slate-400">Map Placeholder</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">FAQ</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                  <span className="font-bold text-slate-900 pr-4">{faq.q}</span>
                  <HiChevronDown size={20} className={`text-slate-400 flex-shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Response Promise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: HiClock, title: "24-Hour Response", desc: "We reply to every inquiry within one business day." },
              { icon: HiChat, title: "Free Consultation", desc: "Initial strategy calls are always complimentary." },
              { icon: HiMail, title: "No Obligations", desc: "Explore your options without any commitment." },
            ].map((item) => (
              <div key={item.title} className="p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                  <item.icon size={32} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
