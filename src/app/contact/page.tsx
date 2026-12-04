"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomSelect } from "@/components/ui/custom-select";
import { Textarea } from "@/components/ui/textarea";
import { BRAND_INFO, OCHAKA_IMAGES } from "@/constants/editorial";
import { useSubmitInquiry } from "@/hooks";
import { inquirySchema, type InquiryFormValues } from "@/validations/store";

export default function ContactPage() {
  const submitInquiry = useSubmitInquiry();

  const { register, handleSubmit, setValue, watch, reset } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { inquiryType: "general" },
  });
  const inquiryType = watch("inquiryType");

  const copyEmail = async () => {
    await navigator.clipboard.writeText(BRAND_INFO.email);
    toast.success("Email copied to clipboard");
  };

  const scrollToForm = (type?: InquiryFormValues["inquiryType"]) => {
    if (type) setValue("inquiryType", type);
    document.getElementById("write-to-us-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <StorefrontLayout>
      <div className="w-full px-3 pt-6 pb-16 sm:px-6 lg:px-10 space-y-12">
        {/* Top Hero + 3 Gradient-Framed Cards (Matches NOVE Contact Screenshot 3) */}
        <section className="rounded-[2rem] bg-[#EFECE6] p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-4">
              <p className="text-xs font-medium text-brand-black/60">Contact</p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-brand-black sm:text-5xl">
                Write, call or message us
              </h1>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-brand-black px-5 py-2 text-xs font-medium text-white transition hover:bg-brand-black/90"
              >
                <span>{BRAND_INFO.email}</span>
              </button>
            </div>

            <div className="max-w-sm space-y-2.5">
              <span className="inline-block rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-brand-black">
                Reply within 1 working day
              </span>
              <p className="text-sm leading-relaxed text-brand-black/70">
                {BRAND_INFO.owner} and the Fashion Hubsession concierge team answer every email, WhatsApp inquiry, and bespoke styling request directly.
              </p>
            </div>
          </div>

          {/* 3 Metallic/Warm Gradient-Border Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-[2rem] bg-gradient-to-br from-[#D6C3B3] via-[#9C8574] to-[#4A3B32] p-2.5 shadow-lg"
            >
              <div className="flex h-full flex-col justify-between rounded-[1.5rem] bg-white p-6 sm:p-7">
                <div>
                  <p className="font-serif text-4xl font-light text-brand-black/15">1</p>
                  <h2 className="mt-3 text-xl font-semibold text-brand-black">Write to us</h2>
                  <p className="mt-1 text-xs text-brand-black/55">By email or the form below</p>

                  <div className="mt-5 rounded-2xl bg-[#F5F2EC] p-4">
                    <div className="flex items-center justify-between text-[11px] text-brand-black/60">
                      <span>We reply within</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-medium text-brand-black">
                        Mon to Sat
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-2xl font-medium text-brand-black">1 day</p>
                  </div>

                  <ul className="mt-5 space-y-2 text-xs text-brand-black/75">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Questions before you buy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Help with an order or delivery</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Exchanges and material care</span>
                    </li>
                  </ul>
                </div>

                <Button
                  type="button"
                  onClick={() => scrollToForm("general")}
                  className="mt-6 w-full rounded-full bg-brand-black text-white hover:bg-brand-black/90"
                >
                  Write to us
                </Button>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="rounded-[2rem] bg-gradient-to-br from-[#2B2623] via-[#12100E] to-[#3B3028] p-2.5 shadow-lg"
            >
              <div className="flex h-full flex-col justify-between rounded-[1.5rem] bg-white p-6 sm:p-7">
                <div>
                  <p className="font-serif text-4xl font-light text-brand-black/15">2</p>
                  <h2 className="mt-3 text-xl font-semibold text-brand-black">Ask on WhatsApp</h2>
                  <p className="mt-1 text-xs text-brand-black/55">Direct Lagos concierge line</p>

                  <div className="mt-5 rounded-2xl bg-[#F5F2EC] p-4">
                    <div className="flex items-center justify-between text-[11px] text-brand-black/60">
                      <span>Concierge line</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-medium text-brand-black">
                        Instant
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-2xl font-medium text-brand-black">
                      {BRAND_INFO.whatsappDisplay}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 text-xs text-brand-black/75">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Live styling &amp; pairing advice</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Same-day Lagos rider updates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Direct WhatsApp checkout support</span>
                    </li>
                  </ul>
                </div>

                <Button
                  asChild
                  className="mt-6 w-full rounded-full bg-brand-black text-white hover:bg-brand-black/90"
                >
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsappInternational}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="rounded-[2rem] bg-gradient-to-br from-[#B59779] via-[#7A5E44] to-[#2F241B] p-2.5 shadow-lg"
            >
              <div className="flex h-full flex-col justify-between rounded-[1.5rem] bg-white p-6 sm:p-7">
                <div>
                  <p className="font-serif text-4xl font-light text-brand-black/15">3</p>
                  <h2 className="mt-3 text-xl font-semibold text-brand-black">Bespoke Atelier</h2>
                  <p className="mt-1 text-xs text-brand-black/55">Custom Aso-oke &amp; bridal sets</p>

                  <div className="mt-5 rounded-2xl bg-[#F5F2EC] p-4">
                    <div className="flex items-center justify-between text-[11px] text-brand-black/60">
                      <span>Craft turnaround</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-medium text-brand-black">
                        Lagos
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-2xl font-medium text-brand-black">7–14 days</p>
                  </div>

                  <ul className="mt-5 space-y-2 text-xs text-brand-black/75">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Custom Aso-oke colour matching</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Bridal &amp; owambe group orders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-black" />
                      <span>Corporate &amp; VIP gift curation</span>
                    </li>
                  </ul>
                </div>

                <Button
                  type="button"
                  onClick={() => scrollToForm("custom_order")}
                  className="mt-6 w-full rounded-full bg-brand-black text-white hover:bg-brand-black/90"
                >
                  Request bespoke order
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bottom Gradient-Framed Write To Us Split Section (Matches NOVE Contact Screenshot 4) */}
        <section
          id="write-to-us-form"
          className="rounded-[2rem] bg-gradient-to-br from-[#C8B2A1] via-[#7A5847] to-[#29211D] p-3 sm:p-5 shadow-xl"
        >
          <div className="grid grid-cols-1 gap-10 rounded-[1.5rem] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            {/* Left Info + Photo */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <div className="space-y-4">
                <p className="flex items-center gap-2 text-xs text-brand-black/65">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Reply within 1 working day</span>
                </p>
                <h2 className="font-serif text-3xl font-bold leading-tight text-brand-black sm:text-4xl">
                  Ask before you buy,{" "}
                  <span className="text-brand-black/50">or after it arrives.</span>
                </h2>
                <p className="text-sm leading-relaxed text-brand-black/65">
                  Questions about sizing, Aso-oke pairings, delivery timelines, or bespoke orders all reach our Lagos studio directly.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl bg-[#F5F2EC]">
                <img
                  src={OCHAKA_IMAGES.editorial.craft}
                  alt="Fashion Hubsession Lagos Studio"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <h3 className="font-serif text-2xl font-bold text-brand-black">Write to us</h3>
              <p className="mt-1 text-xs text-brand-black/55">
                We reply within 1 working day, Monday to Saturday.
              </p>

              <form
                onSubmit={handleSubmit(async (values) => {
                  await submitInquiry.mutateAsync(values);
                  reset();
                })}
                className="mt-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <Label>Name</Label>
                  <Input
                    {...register("fullName")}
                    placeholder="Your name"
                    className="rounded-full"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Email</Label>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="rounded-full"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>How can we help?</Label>
                    <CustomSelect
                      value={inquiryType}
                      onValueChange={(val) =>
                        setValue("inquiryType", val as InquiryFormValues["inquiryType"])
                      }
                      className="rounded-full"
                      options={[
                        { value: "general", label: "General Concierge" },
                        { value: "custom_order", label: "Bespoke / Custom Aso-oke Order" },
                        { value: "styling", label: "Personal Styling" },
                        { value: "wholesale", label: "Wholesale / Trade" },
                        { value: "order_support", label: "Order Support" },
                        { value: "other", label: "Other" },
                      ]}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Subject</Label>
                    <Input
                      {...register("subject")}
                      placeholder="Order, styling, or bespoke"
                      className="rounded-full"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Message</Label>
                  <Textarea
                    {...register("message")}
                    placeholder="Ask about a piece, an order, or a bespoke request"
                    className="min-h-[120px] rounded-2xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitInquiry.isPending}
                  className="w-full rounded-full bg-brand-black py-6 text-white hover:bg-brand-black/90"
                >
                  {submitInquiry.isPending ? "Sending..." : "Send message"}
                </Button>

                <div className="flex items-center gap-2 pt-1 text-xs text-brand-black/65">
                  <span>Or email us at</span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 font-medium text-brand-black underline underline-offset-4"
                  >
                    <span>{BRAND_INFO.email}</span>
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </StorefrontLayout>
  );
}
