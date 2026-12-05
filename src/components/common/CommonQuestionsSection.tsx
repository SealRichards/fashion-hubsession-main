"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useFaqs } from "@/hooks";

type QuestionCard = {
  id: string;
  question: string;
  answer: string;
  badge: string;
  image: string;
  dark?: boolean;
};

const DEFAULT_CARDS: QuestionCard[] = [
  {
    id: "q1",
    question: "Which collection should I choose?",
    answer:
      "For daily sophistication, explore our structured leather pieces. For owambe, bridal, or statement events, our hand-loomed Aso-oke and velvet editions stand out effortlessly.",
    badge: "Aso-oke · Leather · Velvet",
    image: OCHAKA_IMAGES.products[0] ?? "",
  },
  {
    id: "q2",
    question: "What comes with every order?",
    answer:
      "Each piece arrives in a protective Fashion Hubsession cotton dust bag, care card, and tamper-evident luxury packaging ready for gifting.",
    badge: "Dust bag included",
    image: OCHAKA_IMAGES.products[1] ?? "",
  },
  {
    id: "q3",
    question: "Do you offer nationwide & global delivery?",
    answer:
      "Yes. Lagos Express delivers in 1–2 business days, Nationwide Nigeria in 2–5 business days, and DHL/FedEx global shipping in 5–8 business days.",
    badge: "Lagos · NG · Global",
    image: OCHAKA_IMAGES.editorial.logistics,
  },
  {
    id: "q4",
    question: "How does the 7-day exchange work?",
    answer:
      "Message our concierge with your Order ID within 7 days of delivery. Keep the item unused in its original dust bag with tags intact, and we will arrange your exchange.",
    badge: "7 days",
    image: OCHAKA_IMAGES.editorial.craft,
    dark: true,
  },
  {
    id: "q5",
    question: "Can I request bespoke colours or styling?",
    answer:
      "Yes! Reach our Lagos studio directly via the Contact page or WhatsApp 08021175935 for custom Aso-oke pairings, bridal sets, or bulk gifting.",
    badge: "Bespoke",
    image: OCHAKA_IMAGES.products[3] ?? "",
  },
];

export function CommonQuestionsSection() {
  const { data: faqs = [] } = useFaqs();

  const cards: QuestionCard[] = DEFAULT_CARDS.map((card, index) => {
    const apiFaq = faqs[index];
    if (!apiFaq) return card;
    return {
      ...card,
      id: apiFaq._id,
      question: apiFaq.question,
      answer: apiFaq.answer,
    };
  });

  const topRow = cards.slice(0, 3);
  const bottomRow = cards.slice(3, 5);

  return (
    <section className="w-full px-3 py-16 sm:px-6 lg:px-10">
      <div className="mb-12 text-center space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-taupe">
          FAQ
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-tight text-brand-black sm:text-5xl">
          Common questions
        </h2>
        <p className="text-sm text-brand-black/65">
          If yours is not here,{" "}
          <Link href="/contact" className="underline underline-offset-4 hover:text-brand-black">
            write to us
          </Link>
          .
        </p>
      </div>

      {/* Top 3-Card Row (Matches NOVE Screenshot 1) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {topRow.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="flex flex-col overflow-hidden rounded-3xl border border-brand-black/10 bg-white p-4 shadow-sm"
          >
            <div className="relative h-48 overflow-hidden rounded-2xl bg-[#F5F2EC]">
              <img
                src={item.image}
                alt={item.question}
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-brand-black shadow-sm">
                {item.badge}
              </span>
            </div>
            <div className="mt-4 space-y-2 px-1 pb-2">
              <h3 className="text-base font-semibold text-brand-black">{item.question}</h3>
              <p className="text-xs leading-relaxed text-brand-black/65">{item.answer}</p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom 2-Card Asymmetric Row (Dark Left Card + White Right Card) */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {bottomRow.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className={`flex flex-col overflow-hidden rounded-3xl p-5 shadow-sm ${
              item.dark
                ? "bg-brand-black text-brand-ivory"
                : "border border-brand-black/10 bg-white text-brand-black"
            }`}
          >
            <div
              className={`relative h-56 overflow-hidden rounded-2xl ${
                item.dark ? "bg-white/5" : "bg-[#F5F2EC]"
              }`}
            >
              <img
                src={item.image}
                alt={item.question}
                className="h-full w-full object-cover object-top"
              />
              <span
                className={`absolute px-3 py-1 text-[11px] font-medium rounded-full ${
                  item.dark
                    ? "top-3 left-3 bg-white/15 text-white backdrop-blur-sm"
                    : "bottom-3 right-3 bg-white/95 text-brand-black shadow-sm"
                }`}
              >
                {item.badge}
              </span>
            </div>
            <div className="mt-5 space-y-2 px-1 pb-2">
              <h3 className="text-lg font-semibold">{item.question}</h3>
              <p
                className={`text-xs leading-relaxed ${
                  item.dark ? "text-white/75" : "text-brand-black/65"
                }`}
              >
                {item.answer}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

