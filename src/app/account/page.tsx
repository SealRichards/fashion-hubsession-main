"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Gift,
  Heart,
  LayoutGrid,
  LogOut,
  MapPin,
  Package,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { FHLogo } from "@/components/brand/FHLogo";
import { AccountPageSkeleton } from "@/components/Skeletons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { FileUploadField } from "@/components/ui/file-upload-field";
import { InfoPopover } from "@/components/ui/info-popover";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import {
  useChangePassword,
  useDeleteAllNotifications,
  useDeleteNotification,
  useLoggedInUser,
  useLogoutUser,
  useMarkAllNotificationsRead,
  useMyGiftCards,
  useMyNotifications,
  useMyOrders,
  useMyTransactions,
  useToggleWishlist,
  useUpdateProfile,
  useWishlist,
} from "@/hooks";
import { useCartStore } from "@/store/useCartStore";
import { orderRequests } from "@/lib/requests";
import { formatCurrency, formatDate, formatShortId } from "@/utils/formatters";
import type { OrderStatus } from "@/types";

type AccountTab =
  | "overview"
  | "orders"
  | "transactions"
  | "gift_cards"
  | "wishlist"
  | "profile"
  | "security"
  | "notifications";

type TabConfig = {
  id: AccountTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  highlightBadge?: boolean;
};

function getOrderStatusStyle(status: OrderStatus): string {
  switch (status) {
    case "Delivered":
      return "border-emerald-500/30 bg-emerald-500/15 text-emerald-300";
    case "Payment Confirmed":
    case "Handcrafting":
    case "On the way":
      return "border-brand-gold/40 bg-brand-gold/15 text-brand-gold";
    case "Cancelled":
      return "border-rose-500/30 bg-rose-500/15 text-rose-300";
    default:
      return "border-white/20 bg-white/10 text-white/80";
  }
}

function getPaymentStatusStyle(status: string): string {
  switch (status.toLowerCase()) {
    case "completed":
    case "active":
      return "border-emerald-500/30 bg-emerald-500/15 text-emerald-300";
    case "pending":
      return "border-brand-gold/40 bg-brand-gold/15 text-brand-gold";
    case "failed":
    case "cancelled":
    case "expired":
      return "border-rose-500/30 bg-rose-500/15 text-rose-300";
    default:
      return "border-white/20 bg-white/10 text-white/80";
  }
}

function TabSectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-brand-ivory sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1 text-xs text-white/65 sm:text-sm">{description}</p>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

function AccountEmptyState({
  icon: Icon,
  title,
  description,
  ctaHref,
  ctaLabel,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-brand-ivory">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-white/60">
        {description}
      </p>
      {ctaHref && ctaLabel ? (
        <Button asChild size="sm" variant="gold" className="mt-5 rounded-full px-6">
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      ) : null}
    </div>
  );
}

export default function AccountDashboardPage() {
  const router = useRouter();
  const { data: user, isLoading, isFetching } = useLoggedInUser();
  const { data: orders = [] } = useMyOrders();
  const { data: transactions = [] } = useMyTransactions();
  const { data: giftCards = [] } = useMyGiftCards();
  const { data: wishlist } = useWishlist();
  const { data: notifications = [] } = useMyNotifications();
  const toggleWishlist = useToggleWishlist();
  const markAllRead = useMarkAllNotificationsRead();
  const deleteNotification = useDeleteNotification();
  const deleteAllNotifications = useDeleteAllNotifications();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();
  const logout = useLogoutUser();
  const { addItem } = useCartStore();

  const [tab, setTab] = useState<AccountTab>("overview");
  const [txFilter, setTxFilter] = useState<"all" | "completed" | "failed" | "pending">("all");
  const [retryingOrderId, setRetryingOrderId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (!isLoading && !isFetching && !user) {
      router.replace("/login");
    }
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setPhoneNumber(user.phoneNumber || "");
      setAddress(user.address || "");
    }
  }, [user, isLoading, isFetching, router]);

  if (isLoading || (isFetching && !user) || !user) {
    return (
      <StorefrontLayout>
        <AccountPageSkeleton />
      </StorefrontLayout>
    );
  }

  const wishlistProducts = wishlist?.products ?? [];
  const unreadAlertsCount = notifications.filter((n) => !n.read).length;
  const activeGiftCardBalance = giftCards
    .filter((c) => c.status === "active" && c.balance > 0)
    .reduce((sum, c) => sum + c.balance, 0);

  const tabItems: TabConfig[] = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "orders", label: "Orders", icon: Package, badge: orders.length },
    {
      id: "transactions",
      label: "Transactions",
      icon: CreditCard,
      badge: transactions.length,
    },
    { id: "gift_cards", label: "Gift Cards", icon: Gift, badge: giftCards.length },
    {
      id: "wishlist",
      label: "Wishlist",
      icon: Heart,
      badge: wishlistProducts.length,
    },
    { id: "profile", label: "Profile", icon: UserCheck },
    { id: "security", label: "Security", icon: ShieldCheck },
    {
      id: "notifications",
      label: "Alerts",
      icon: Bell,
      badge: unreadAlertsCount > 0 ? unreadAlertsCount : notifications.length,
      highlightBadge: unreadAlertsCount > 0,
    },
  ];

  const handleCopyGiftCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success("Gift card code copied");
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 1800);
  };

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {/* Top Client Welcome Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-brand-gold/60 bg-brand-black text-lg font-bold text-brand-gold shadow-md">
              {user.avatar?.url ? (
                <img
                  src={user.avatar.url}
                  alt={user.firstName}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span>
                  {user.firstName?.[0]}
                  {user.lastName?.[0]}
                </span>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-taupe">
                  Client Account
                </p>
                {user.isVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-black px-2.5 py-0.5 text-[10px] font-medium text-brand-gold">
                    <Sparkles className="h-2.5 w-2.5" />
                    Verified Atelier Client
                  </span>
                ) : null}
              </div>
              <h1 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                Welcome, {user.firstName}
              </h1>
              <p className="text-sm text-brand-taupe">{user.email}</p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={logout}
            className="w-fit gap-2 rounded-full border-brand-black/20 px-5"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>

        {/* NOVE Dark Account Portal */}
        <TabsPrimitive.Root
          value={tab}
          onValueChange={(value) => setTab(value as AccountTab)}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1816] text-brand-ivory shadow-2xl"
        >
          {/* Advanced Scrollable Segmented Tab Rail */}
          <div className="border-b border-white/10 bg-[#141210]/90 px-4 py-3.5 sm:px-6">
            <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <TabsPrimitive.List
                aria-label="Account sections"
                className="inline-flex min-w-full items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5"
              >
                {tabItems.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <TabsPrimitive.Trigger
                      key={item.id}
                      value={item.id}
                      className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-gold/60 ${
                        active
                          ? "font-semibold text-brand-black"
                          : "text-white/70 hover:bg-white/[0.05] hover:text-brand-ivory"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="account-active-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-brand-ivory shadow-md"
                        />
                      ) : null}
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <Icon
                          className={`h-3.5 w-3.5 ${
                            active ? "text-brand-black" : "text-brand-gold/80"
                          }`}
                        />
                        <span>{item.label}</span>
                        {item.badge !== undefined ? (
                          <span
                            className={`inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                              active
                                ? "bg-brand-black/10 text-brand-black"
                                : item.highlightBadge
                                  ? "bg-brand-gold text-brand-black"
                                  : "bg-white/10 text-white/75"
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </span>
                    </TabsPrimitive.Trigger>
                  );
                })}
              </TabsPrimitive.List>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              {tab === "overview" && (
                <TabsPrimitive.Content key="overview" value="overview" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-8"
                  >
                    <TabSectionHeader
                      eyebrow="Client Summary"
                      title="Your Fashion Hubsession Concierge"
                      description="Quick snapshot of your bespoke orders, saved wish list, store credit, and studio notices."
                      action={
                        <Button asChild size="sm" variant="gold" className="rounded-full">
                          <Link href="/shop" className="gap-1.5">
                            Explore Collection
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      }
                    />

                    {/* Interactive KPI Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          label: "Total Orders",
                          value: String(orders.length),
                          hint: "View order history",
                          info: "Total number of orders you have placed with Fashion Hubsession.",
                          icon: Package,
                          target: "orders" as AccountTab,
                        },
                        {
                          label: "Gift Card Credit",
                          value: formatCurrency(activeGiftCardBalance),
                          hint: "Manage e-gift cards",
                          info: "Total remaining redeemable balance across your active Fashion Hubsession e-gift cards.",
                          icon: Gift,
                          target: "gift_cards" as AccountTab,
                        },
                        {
                          label: "Saved Wishlist",
                          value: String(wishlistProducts.length),
                          hint: "Curated pieces",
                          info: "Number of handcrafted pieces currently saved in your wishlist.",
                          icon: Heart,
                          target: "wishlist" as AccountTab,
                        },
                        {
                          label: "Unread Alerts",
                          value: String(unreadAlertsCount),
                          hint: "Studio updates",
                          info: "Unread order, payment, and concierge alerts waiting for your review.",
                          icon: Bell,
                          target: "notifications" as AccountTab,
                        },
                      ].map((kpi) => {
                        const KpiIcon = kpi.icon;
                        return (
                          <div
                            key={kpi.label}
                            role="button"
                            tabIndex={0}
                            onClick={() => setTab(kpi.target)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setTab(kpi.target);
                              }
                            }}
                            className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all hover:border-brand-gold/40 hover:bg-white/[0.08]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-medium text-white/65">
                                  {kpi.label}
                                </span>
                                <InfoPopover
                                  title={kpi.label}
                                  content={kpi.info}
                                  align="left"
                                />
                              </div>
                              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-gold/25 bg-brand-gold/10 text-brand-gold transition-transform group-hover:scale-105">
                                <KpiIcon className="h-3.5 w-3.5" />
                              </span>
                            </div>
                            <p className="mt-3 font-serif text-3xl font-bold text-brand-gold">
                              {kpi.value}
                            </p>
                            <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-white/50 transition-colors group-hover:text-brand-ivory">
                              {kpi.hint}
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Two-Column Overview Activity */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-7">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-serif text-lg font-semibold">
                              Recent Orders
                            </h3>
                            <InfoPopover
                              title="Recent Orders"
                              align="left"
                              content="Your 3 most recent orders, showing total order value including any gift card credit applied."
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => setTab("orders")}
                            className="text-xs font-medium text-brand-gold hover:underline"
                          >
                            View all ({orders.length})
                          </button>
                        </div>

                        {orders.length === 0 ? (
                          <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-xs text-white/55">
                            No orders placed yet. Discover our latest Aso-oke and leather editions in the shop.
                          </p>
                        ) : (
                          <div className="space-y-2.5">
                            {orders.slice(0, 3).map((o) => (
                              <div
                                key={o._id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs"
                              >
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono font-bold text-brand-ivory">
                                      {formatShortId(o._id)}
                                    </span>
                                    <span
                                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getOrderStatusStyle(o.status)}`}
                                    >
                                      {o.status}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-white/55">
                                    {formatDate(o.createdAt)} · {o.products.length}{" "}
                                    {o.products.length === 1 ? "piece" : "pieces"}
                                  </p>
                                </div>
                                <span className="font-semibold text-brand-gold">
                                  {formatCurrency(
                                    Number(o.amount || 0) +
                                      Number(o.giftCardAmount || 0),
                                    o.currency,
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-serif text-lg font-semibold">
                              Client Delivery Details
                            </h3>
                            <InfoPopover
                              title="Client Delivery Details"
                              align="left"
                              content="Default contact and shipping address used to prefill your checkout orders."
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => setTab("profile")}
                            className="text-xs font-medium text-brand-gold hover:underline"
                          >
                            Edit profile
                          </button>
                        </div>
                        <div className="space-y-3 text-xs text-white/75">
                          <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.04] p-3">
                            <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                            <div>
                              <p className="font-semibold text-brand-ivory">
                                {user.firstName} {user.lastName}
                              </p>
                              <p className="text-white/60">{user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-3">
                            <Phone className="h-4 w-4 shrink-0 text-brand-gold" />
                            <span>
                              {user.phoneNumber || "Add phone number in Profile"}
                            </span>
                          </div>
                          <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.04] p-3">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                            <span>
                              {user.address || "Add default delivery address in Profile"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "orders" && (
                <TabsPrimitive.Content key="orders" value="orders" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Fulfilment & Tracking"
                      title={`Your Orders (${orders.length})`}
                      description="Follow crafting progress, Paystack verification, and courier tracking across your purchases."
                      action={
                        <Button asChild size="sm" variant="ivory" className="rounded-full">
                          <Link href="/track-order">Track Order ID</Link>
                        </Button>
                      }
                    />

                    {orders.length === 0 ? (
                      <AccountEmptyState
                        icon={Package}
                        title="No orders placed yet"
                        description="When you commission or purchase an item from Fashion Hubsession, your live crafting and courier status will appear here."
                        ctaHref="/shop"
                        ctaLabel="Explore Handcrafted Pieces"
                      />
                    ) : (
                      <div className="space-y-4">
                        {orders.map((o) => {
                          const totalItems = o.products.reduce(
                            (sum, item) => sum + item.quantity,
                            0,
                          );
                          return (
                            <div
                              key={o._id}
                              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="space-y-1.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-sm font-bold text-brand-ivory">
                                      {formatShortId(o._id)}
                                    </span>
                                    <span
                                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${getOrderStatusStyle(o.status)}`}
                                    >
                                      {o.status}
                                    </span>
                                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/70">
                                      {o.orderChannel} · {o.paymentMethod.replace(/_/g, " ")}
                                    </span>
                                  </div>
                                  <p className="text-xs text-white/60">
                                    Placed {formatDate(o.createdAt)} · {totalItems}{" "}
                                    {totalItems === 1 ? "item" : "items"}
                                    {o.trackingNumber
                                      ? ` · Courier Ref: ${o.trackingNumber}`
                                      : ""}
                                  </p>
                                </div>

                                <div className="flex items-center gap-3">
                                  <div className="text-right">
                                    <p className="font-serif text-lg font-bold text-brand-gold">
                                      {formatCurrency(
                                        Number(o.amount || 0) +
                                          Number(o.giftCardAmount || 0),
                                        o.currency,
                                      )}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-wider text-white/55">
                                      Payment: {o.paymentStatus}
                                    </p>
                                  </div>
                                  <Button
                                    asChild
                                    size="sm"
                                    variant="ivory"
                                    className="rounded-full"
                                  >
                                    <Link href="/track-order">Track</Link>
                                  </Button>
                                </div>
                              </div>

                              {o.products.length > 0 ? (
                                <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                                  {o.products.slice(0, 3).map((item, idx) => (
                                    <div
                                      key={`${o._id}-${item._id}-${idx}`}
                                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141210]/70 px-3 py-2 text-xs"
                                    >
                                      <img
                                        src={
                                          item.attachments?.[0] ??
                                          OCHAKA_IMAGES.products[
                                            idx % OCHAKA_IMAGES.products.length
                                          ] ??
                                          OCHAKA_IMAGES.products[0]!
                                        }
                                        alt={item.productName}
                                        className="h-10 w-10 rounded-lg object-cover object-top"
                                      />
                                      <div>
                                        <p className="font-medium text-brand-ivory">
                                          {item.productName}
                                        </p>
                                        <p className="text-[11px] text-white/55">
                                          Qty {item.quantity}
                                          {item.color ? ` · ${item.color}` : ""}
                                          {item.size ? ` · ${item.size}` : ""}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                  {o.products.length > 3 ? (
                                    <div className="flex items-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
                                      +{o.products.length - 3} more
                                    </div>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "transactions" && (
                <TabsPrimitive.Content key="transactions" value="transactions" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Billing & Receipts"
                      title={`Transactions (${transactions.length})`}
                      description="Complete ledger of Paystack settlements, failed attempts, gift card redemptions, and e-gift card purchases."
                    />

                    {transactions.length === 0 ? (
                      <AccountEmptyState
                        icon={CreditCard}
                        title="No transactions recorded yet"
                        description="Your completed checkout payments and gift card purchases will appear here with reference receipts."
                        ctaHref="/shop"
                        ctaLabel="Browse Shop"
                      />
                    ) : (
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              ["all", `All (${transactions.length})`],
                              [
                                "completed",
                                `Successful (${transactions.filter((t) => t.paymentStatus === "completed").length})`,
                              ],
                              [
                                "failed",
                                `Failed (${transactions.filter((t) => t.paymentStatus === "failed").length})`,
                              ],
                              [
                                "pending",
                                `Pending (${transactions.filter((t) => t.paymentStatus === "pending").length})`,
                              ],
                            ] as const
                          ).map(([key, label]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setTxFilter(key)}
                              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                                txFilter === key
                                  ? "border-brand-gold bg-brand-gold text-brand-black"
                                  : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {transactions
                          .filter((tx) => txFilter === "all" || tx.paymentStatus === txFilter)
                          .map((tx) => {
                            const canRetry =
                              tx.kind === "order" &&
                              (tx.paymentStatus === "failed" ||
                                tx.paymentStatus === "pending") &&
                              tx.paymentMethod.includes("paystack");
                            return (
                              <div
                                key={`${tx.kind}-${tx._id}`}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs transition hover:border-white/20"
                              >
                                <div className="flex items-center gap-3.5">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-gold/25 bg-brand-gold/10 text-brand-gold">
                                    {tx.kind === "gift_card" ? (
                                      <Gift className="h-4 w-4" />
                                    ) : (
                                      <Package className="h-4 w-4" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-brand-ivory">
                                      {tx.description}
                                    </p>
                                    <p className="mt-0.5 text-white/60">
                                      {formatDate(tx.createdAt)} ·{" "}
                                      {tx.paymentMethod.replace(/_/g, " ")} · Ref:{" "}
                                      <span className="font-mono text-white/80">
                                        {tx.reference}
                                      </span>
                                    </p>
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                  <span
                                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${getPaymentStatusStyle(tx.paymentStatus)}`}
                                  >
                                    {tx.paymentStatus}
                                  </span>
                                  {canRetry ? (
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="gold"
                                      disabled={retryingOrderId === tx._id}
                                      onClick={async () => {
                                        try {
                                          setRetryingOrderId(tx._id);
                                          const res = await orderRequests.initializePaystack({
                                            orderId: tx._id,
                                            callbackUrl: `${window.location.origin}/checkout/verify`,
                                            forceNewReference: true,
                                          });
                                          if (res.data.authorizationUrl) {
                                            window.location.href = res.data.authorizationUrl;
                                          }
                                        } catch {
                                          toast.error("Unable to restart payment");
                                        } finally {
                                          setRetryingOrderId(null);
                                        }
                                      }}
                                      className="h-7 gap-1 rounded-full px-3 text-[11px]"
                                    >
                                      <RotateCcw className="h-3 w-3" />
                                      {retryingOrderId === tx._id ? "Redirecting..." : "Retry"}
                                    </Button>
                                  ) : null}
                                  <div className="text-right">
                                    <p className="font-serif text-base font-bold text-brand-gold">
                                      {formatCurrency(
                                        tx.amount + tx.giftCardAmount,
                                        tx.currency,
                                      )}
                                    </p>
                                    {tx.giftCardAmount > 0 ? (
                                      <p className="text-[10px] text-white/55">
                                        Includes{" "}
                                        {formatCurrency(tx.giftCardAmount, tx.currency)} gift
                                        credit
                                      </p>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "gift_cards" && (
                <TabsPrimitive.Content key="gift_cards" value="gift_cards" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Store Credit & Gifting"
                      title={`Gift Cards (${giftCards.length})`}
                      description="Redeem your active Fashion Hubsession e-gift card balance seamlessly during checkout."
                      action={
                        <Button asChild size="sm" variant="gold" className="rounded-full">
                          <Link href="/gift-cards">Send a Gift Card</Link>
                        </Button>
                      }
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-gold/35 bg-gradient-to-r from-brand-gold/15 via-white/[0.04] to-transparent p-5">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-brand-gold/90">
                          Available Active Gift Credit
                        </p>
                        <p className="mt-1 font-serif text-3xl font-bold text-brand-gold">
                          {formatCurrency(activeGiftCardBalance)}
                        </p>
                      </div>
                      <span className="rounded-full border border-brand-gold/30 bg-brand-black/60 px-3.5 py-1.5 text-[11px] text-white/80">
                        Apply any code below in your checkout bag
                      </span>
                    </div>

                    {giftCards.length === 0 ? (
                      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2">
                        <div className="relative flex aspect-[1.6/1] flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/40 bg-brand-black p-6 text-brand-ivory shadow-xl">
                          <div className="flex items-center justify-between">
                            <FHLogo variant="dark" />
                            <span className="rounded-full border border-brand-gold/40 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-gold">
                              E-Gift Card
                            </span>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-white/60">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="font-serif text-3xl font-bold text-brand-gold">
                              {formatCurrency(0)}
                            </p>
                            <p className="font-mono text-xs tracking-widest text-white/50">
                              FH-GIFT-XXXX-XXXX
                            </p>
                          </div>
                        </div>
                        <AccountEmptyState
                          icon={Gift}
                          title="No gift cards sent or received yet"
                          description="Treat someone special or store luxury credit for your next bespoke piece."
                          ctaHref="/gift-cards"
                          ctaLabel="Send an E-Gift Card"
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {giftCards.map((card) => {
                          const percentRemaining =
                            card.amount > 0
                              ? Math.min(
                                  100,
                                  Math.round((card.balance / card.amount) * 100),
                                )
                              : 0;
                          const isCopied = copiedCode === card.code;
                          return (
                            <div
                              key={card._id}
                              className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-brand-gold/45 bg-gradient-to-br from-brand-black via-[#171411] to-[#231D15] p-6 text-brand-ivory shadow-xl"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <FHLogo variant="dark" />
                                <span
                                  className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${getPaymentStatusStyle(card.status)}`}
                                >
                                  {card.cardType === "digital"
                                    ? "E-Gift Card"
                                    : "Luxury Box"}{" "}
                                  · {card.status}
                                </span>
                              </div>

                              <div className="space-y-2">
                                <p className="text-xs text-white/70">
                                  Recipient:{" "}
                                  <span className="font-medium text-brand-ivory">
                                    {card.recipientName ||
                                      `${user.firstName} ${user.lastName}`}
                                  </span>
                                </p>
                                <div className="flex items-baseline gap-2">
                                  <p className="font-serif text-3xl font-bold text-brand-gold">
                                    {formatCurrency(card.balance, card.currency)}
                                  </p>
                                  <span className="text-xs text-white/55">
                                    of {formatCurrency(card.amount, card.currency)}
                                  </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                  <div
                                    className="h-full rounded-full bg-brand-gold transition-all"
                                    style={{ width: `${percentRemaining}%` }}
                                  />
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono font-bold tracking-wider text-brand-gold">
                                    {card.code}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyGiftCode(card.code)}
                                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[10px] font-medium text-white/85 transition hover:bg-white/20"
                                    title="Copy code"
                                  >
                                    {isCopied ? (
                                      <>
                                        <Check className="h-3 w-3 text-emerald-300" />
                                        Copied
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="h-3 w-3" />
                                        Copy
                                      </>
                                    )}
                                  </button>
                                </div>
                                <span className="text-[11px] text-white/60">
                                  From {card.senderName}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "wishlist" && (
                <TabsPrimitive.Content key="wishlist" value="wishlist" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Personal Curation"
                      title={`Saved Wishlist (${wishlistProducts.length})`}
                      description="Move your curated pieces straight into your bag or revisit craftsmanship specifications."
                      action={
                        <Button asChild size="sm" variant="ivory" className="rounded-full">
                          <Link href="/shop">Continue Shopping</Link>
                        </Button>
                      }
                    />

                    {wishlistProducts.length === 0 ? (
                      <AccountEmptyState
                        icon={Heart}
                        title="Your wishlist is waiting for its first piece"
                        description="Tap the heart icon on any handcrafted Aso-oke or calfskin design in our catalog to save it here."
                        ctaHref="/shop"
                        ctaLabel="Discover Signature Pieces"
                      />
                    ) : (
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {wishlistProducts.map((p, index) => {
                          const image =
                            p.attachments?.[0] ??
                            OCHAKA_IMAGES.products[
                              index % OCHAKA_IMAGES.products.length
                            ] ??
                            OCHAKA_IMAGES.products[0]!;
                          const isPreOrder = p.availabilityStatus === "pre_order";
                          const isOutOfStock = p.quantity <= 0;

                          return (
                            <div
                              key={p._id}
                              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141210] transition-all hover:border-brand-gold/40"
                            >
                              <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                                <Link href={`/shop/${p._id}`} className="block h-full w-full">
                                  <img
                                    src={image}
                                    alt={p.productName}
                                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                  />
                                </Link>
                                {p.material || p.collectionName ? (
                                  <span className="absolute left-3 top-3 rounded-full bg-brand-black/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-gold backdrop-blur-sm">
                                    {p.material || p.collectionName}
                                  </span>
                                ) : null}
                                <button
                                  type="button"
                                  disabled={toggleWishlist.isPending}
                                  onClick={() => toggleWishlist.mutate(p._id)}
                                  title="Remove from wishlist"
                                  aria-label={`Remove ${p.productName} from wishlist`}
                                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-brand-black/75 text-white/80 backdrop-blur-sm transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-white/55">
                                    <span>{p.collectionName || p.productType}</span>
                                    <span
                                      className={`rounded-full px-2 py-0.5 font-semibold ${
                                        isOutOfStock && !isPreOrder
                                          ? "bg-rose-500/15 text-rose-300"
                                          : isPreOrder
                                            ? "bg-brand-gold/20 text-brand-gold"
                                            : "bg-emerald-500/15 text-emerald-300"
                                      }`}
                                    >
                                      {isOutOfStock && !isPreOrder
                                        ? "Sold Out"
                                        : isPreOrder
                                          ? "Pre-Order"
                                          : "In Store"}
                                    </span>
                                  </div>

                                  <Link
                                    href={`/shop/${p._id}`}
                                    className="block font-serif text-lg font-semibold leading-snug text-brand-ivory hover:text-brand-gold"
                                  >
                                    {p.productName}
                                  </Link>

                                  <div className="flex items-baseline gap-2">
                                    <span className="font-serif text-base font-bold text-brand-gold">
                                      {formatCurrency(p.price)}
                                    </span>
                                    {p.compareAtPrice && p.compareAtPrice > p.price ? (
                                      <span className="text-xs text-white/40 line-through">
                                        {formatCurrency(p.compareAtPrice)}
                                      </span>
                                    ) : null}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 border-t border-white/10 pt-3">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="gold"
                                    disabled={isOutOfStock && !isPreOrder}
                                    onClick={() =>
                                      addItem({
                                        id: p._id,
                                        productName: p.productName,
                                        subtitle:
                                          p.material || p.collectionName || p.productType,
                                        price: p.price,
                                        quantity: 1,
                                        image,
                                        color: p.color?.[0],
                                        size: p.size?.[0],
                                      })
                                    }
                                    className="flex-1 gap-1.5 rounded-full"
                                  >
                                    <ShoppingBag className="h-3.5 w-3.5" />
                                    {isOutOfStock && !isPreOrder
                                      ? "Sold Out"
                                      : isPreOrder
                                        ? "Pre-Order"
                                        : "Add to Bag"}
                                  </Button>
                                  <Button
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    className="rounded-full border-white/20 bg-transparent text-brand-ivory hover:bg-white/10 hover:text-white"
                                  >
                                    <Link href={`/shop/${p._id}`} aria-label={`View ${p.productName}`}>
                                      <ExternalLink className="h-3.5 w-3.5" />
                                    </Link>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "profile" && (
                <TabsPrimitive.Content key="profile" value="profile" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Client Identity"
                      title="Profile & Delivery Preferences"
                      description="Keep your contact details, profile portrait, and default delivery address up to date for seamless checkouts."
                    />

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
                        <div className="flex items-center gap-4">
                          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-brand-gold/50 bg-white/10 text-lg font-bold text-brand-gold">
                            {avatarPreview || user.avatar?.url ? (
                              <img
                                src={avatarPreview || user.avatar?.url}
                                alt={user.firstName}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <span>
                                {user.firstName?.[0]}
                                {user.lastName?.[0]}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="font-serif text-xl font-bold text-brand-ivory">
                              {firstName || user.firstName} {lastName || user.lastName}
                            </p>
                            <p className="text-xs text-white/60">{user.email}</p>
                            <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-2.5 py-0.5 text-[10px] font-medium text-brand-gold">
                              <CheckCircle2 className="h-3 w-3" />
                              Active Account
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-white/65">
                          <p>
                            <span className="text-white/45">Phone: </span>
                            {phoneNumber || "Not set"}
                          </p>
                          <p>
                            <span className="text-white/45">Delivery Address: </span>
                            {address || "Not set"}
                          </p>
                        </div>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          updateProfile.mutate({
                            firstName,
                            lastName,
                            phoneNumber,
                            address,
                            avatar: avatarFile,
                          });
                        }}
                        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:col-span-7"
                      >
                        <div className="space-y-1.5">
                          <Label className="text-white/85">Update Profile Picture</Label>
                          <FileUploadField
                            accept="image/*"
                            previewUrl={avatarPreview || user.avatar?.url || null}
                            fileName={avatarFile?.name}
                            placeholder="Choose a new profile picture"
                            helperText="PNG, JPG or WEBP"
                            onFilesSelected={(files) => {
                              const file = files[0] ?? null;
                              setAvatarFile(file);
                              setAvatarPreview(file ? URL.createObjectURL(file) : null);
                            }}
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <Label className="text-white/85">First Name</Label>
                            <Input
                              className="bg-white text-brand-black"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-white/85">Last Name</Label>
                            <Input
                              className="bg-white text-brand-black"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Label className="text-white/85">Phone Number</Label>
                          <Input
                            className="bg-white text-brand-black"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="+234..."
                          />
                        </div>

                        <div className="space-y-1.5">
                          <Label className="text-white/85">Delivery Address</Label>
                          <Input
                            className="bg-white text-brand-black"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Street, city, state"
                          />
                        </div>

                        <div className="pt-2">
                          <Button
                            type="submit"
                            variant="gold"
                            disabled={updateProfile.isPending}
                            className="rounded-full px-7"
                          >
                            {updateProfile.isPending ? "Saving..." : "Save Profile"}
                          </Button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "security" && (
                <TabsPrimitive.Content key="security" value="security" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Account Protection"
                      title="Password & Security"
                      description="Rotate your account password regularly to protect your orders, saved addresses, and gift card balance."
                    />

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-gold/30 bg-brand-gold/10 text-brand-gold">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-brand-ivory">
                          Password Best Practices
                        </h3>
                        <ul className="space-y-2 text-xs leading-relaxed text-white/65">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold" />
                            <span>Use at least 8 characters mixing letters and digits.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold" />
                            <span>Avoid reusing passwords from other retail accounts.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold" />
                            <span>Your active email ({user.email}) receives order &amp; security confirmations.</span>
                          </li>
                        </ul>
                      </div>

                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          await changePassword.mutateAsync({
                            currentPassword,
                            newPassword,
                          });
                          setCurrentPassword("");
                          setNewPassword("");
                        }}
                        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:col-span-7"
                      >
                        <div className="space-y-1.5">
                          <Label className="text-white/85">Current Password</Label>
                          <PasswordInput
                            className="bg-white text-brand-black"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-white/85">New Password</Label>
                          <PasswordInput
                            className="bg-white text-brand-black"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                          />
                        </div>
                        <div className="pt-2">
                          <Button
                            type="submit"
                            variant="gold"
                            disabled={
                              changePassword.isPending ||
                              !currentPassword ||
                              !newPassword
                            }
                            className="rounded-full px-7"
                          >
                            {changePassword.isPending
                              ? "Updating..."
                              : "Update Password"}
                          </Button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                </TabsPrimitive.Content>
              )}

              {tab === "notifications" && (
                <TabsPrimitive.Content key="notifications" value="notifications" forceMount>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <TabSectionHeader
                      eyebrow="Studio Notices"
                      title={`Alerts (${notifications.length})`}
                      description={
                        unreadAlertsCount > 0
                          ? `You have ${unreadAlertsCount} unread studio notification${unreadAlertsCount === 1 ? "" : "s"}.`
                          : "You are completely caught up on order milestones and studio updates."
                      }
                      action={
                        notifications.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-2">
                            {unreadAlertsCount > 0 ? (
                              <Button
                                type="button"
                                size="sm"
                                variant="ivory"
                                disabled={markAllRead.isPending}
                                onClick={() => markAllRead.mutate()}
                                className="gap-1.5 rounded-full"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {markAllRead.isPending
                                  ? "Updating..."
                                  : "Mark All as Read"}
                              </Button>
                            ) : null}
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              disabled={deleteAllNotifications.isPending}
                              onClick={() => deleteAllNotifications.mutate()}
                              className="gap-1.5 rounded-full border-white/20 bg-transparent text-white/80 hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              {deleteAllNotifications.isPending
                                ? "Clearing..."
                                : "Clear All"}
                            </Button>
                          </div>
                        ) : null
                      }
                    />

                    {notifications.length === 0 ? (
                      <AccountEmptyState
                        icon={Bell}
                        title="No alerts right now"
                        description="Order confirmations, dispatch notices, and account updates will be logged here."
                      />
                    ) : (
                      <div className="space-y-3">
                        {notifications.map((n) => (
                          <div
                            key={n._id}
                            className={`flex items-start justify-between gap-4 rounded-2xl border p-4 text-xs transition ${
                              n.read
                                ? "border-white/10 bg-white/[0.03]"
                                : "border-brand-gold/40 bg-brand-gold/[0.07]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                                  n.read ? "bg-white/25" : "bg-brand-gold"
                                }`}
                              />
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-sm font-semibold text-brand-gold">
                                    {n.title}
                                  </p>
                                  {!n.read ? (
                                    <span className="rounded-full bg-brand-gold/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-gold">
                                      New
                                    </span>
                                  ) : null}
                                </div>
                                <p className="leading-relaxed text-white/80">
                                  {n.description}
                                </p>
                                <p className="text-[11px] text-white/45">
                                  {formatDate(n.createdAt)}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              disabled={deleteNotification.isPending}
                              onClick={() => deleteNotification.mutate(n._id)}
                              aria-label={`Delete alert ${n.title}`}
                              title="Delete alert"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </TabsPrimitive.Content>
              )}
            </AnimatePresence>
          </div>
        </TabsPrimitive.Root>
      </div>
    </StorefrontLayout>
  );
}
