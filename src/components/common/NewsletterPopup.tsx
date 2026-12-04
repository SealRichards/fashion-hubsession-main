"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useSubscribeNewsletter } from "@/hooks";

const SUBSCRIBED_KEY = "fh_newsletter_subscribed";
const DISMISSED_KEY = "fh_newsletter_dismissed";

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const subscribe = useSubscribeNewsletter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isSubscribed = localStorage.getItem(SUBSCRIBED_KEY) === "true";
    const isDismissed = localStorage.getItem(DISMISSED_KEY) === "true";
    setSubscribed(isSubscribed);

    if (!isSubscribed && !isDismissed) {
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(DISMISSED_KEY, "true");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    await subscribe.mutateAsync({ email, name, source: "popup" });
    if (typeof window !== "undefined") {
      localStorage.setItem(SUBSCRIBED_KEY, "true");
    }
    setSubscribed(true);
    setTimeout(() => setOpen(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative grid w-full max-w-2xl overflow-hidden rounded-[2rem] border border-brand-gold/30 bg-brand-ivory text-brand-black shadow-2xl sm:grid-cols-12"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close newsletter popup"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-brand-black shadow hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="hidden sm:col-span-5 sm:block bg-brand-black">
              <img
                src={OCHAKA_IMAGES.editorial.newsletter}
                alt="Fashion Hubsession VIP Circle"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8 sm:col-span-7 flex flex-col justify-center space-y-4">
              {subscribed ? (
                <div className="space-y-3 text-center py-6">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="font-serif text-2xl font-bold">Welcome to the VIP Circle</h3>
                  <p className="text-xs text-brand-taupe">
                    You are subscribed to Fashion Hubsession private drops, trunk show invites, and seasonal edits.
                  </p>
                </div>
              ) : (
                <>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-black px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
                    <Sparkles className="h-3 w-3" />
                    VIP Circle
                  </span>
                  <h2 className="font-serif text-3xl font-bold leading-tight">
                    Private Drops &amp; Atelier Invitations
                  </h2>
                  <p className="text-xs leading-relaxed text-brand-black/65">
                    Join our inner circle for early access to limited Aso-oke collections, trunk shows, and exclusive member privileges.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="First name (optional)"
                      className="rounded-full bg-white"
                    />
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="rounded-full bg-white"
                    />
                    <Button
                      type="submit"
                      disabled={subscribe.isPending}
                      className="w-full rounded-full bg-brand-black text-white hover:bg-brand-black/90"
                    >
                      {subscribe.isPending ? "Joining..." : "Join VIP Circle"}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

