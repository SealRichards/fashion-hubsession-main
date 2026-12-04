"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { FileUploadField } from "@/components/ui/file-upload-field";
import {
  useChangePassword,
  useLoggedInUser,
  useLogoutUser,
  useMyNotifications,
  useMyOrders,
  useUpdateProfile,
  useWishlist,
} from "@/hooks";
import { formatCurrency, formatDate, formatShortId } from "@/utils/formatters";

type AccountTab = "overview" | "orders" | "wishlist" | "profile" | "security" | "notifications";

export default function AccountDashboardPage() {
  const router = useRouter();
  const { data: user, isLoading } = useLoggedInUser();
  const { data: orders = [] } = useMyOrders();
  const { data: wishlist } = useWishlist();
  const { data: notifications = [] } = useMyNotifications();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();
  const logout = useLogoutUser();

  const [tab, setTab] = useState<AccountTab>("overview");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setPhoneNumber(user.phoneNumber || "");
      setAddress(user.address || "");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <StorefrontLayout>
        <div className="py-24 text-center text-sm text-brand-taupe">Loading your account...</div>
      </StorefrontLayout>
    );
  }

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-brand-gold/50 bg-brand-black text-lg font-bold text-brand-gold">
              {user.avatar?.url ? (
                <img
                  src={user.avatar.url}
                  alt={user.firstName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>
                  {user.firstName?.[0]}
                  {user.lastName?.[0]}
                </span>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
                Client Account
              </p>
              <h1 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                Welcome, {user.firstName}
              </h1>
              <p className="text-sm text-brand-taupe">{user.email}</p>
            </div>
          </div>
          <Button type="button" variant="outline" onClick={logout} className="gap-2 w-fit">
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>

        {/* NOVE Dark Container */}
        <div className="overflow-hidden rounded-[2rem] bg-[#1A1816] text-brand-ivory shadow-2xl border border-white/10">
          <div className="flex flex-wrap gap-2 border-b border-white/10 px-6 py-4">
            {(
              [
                ["overview", "Overview"],
                ["orders", `Orders (${orders.length})`],
                ["wishlist", `Wishlist (${wishlist?.products?.length ?? 0})`],
                ["profile", "Profile"],
                ["security", "Security"],
                ["notifications", `Alerts (${notifications.length})`],
              ] as [AccountTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  tab === id
                    ? "bg-brand-ivory text-brand-black font-semibold"
                    : "bg-white/5 text-white/75 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {tab === "overview" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/60">Total Orders</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-brand-gold">
                    {orders.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/60">Saved Wishlist</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-brand-gold">
                    {wishlist?.products?.length ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/60">Unread Alerts</p>
                  <p className="mt-2 font-serif text-3xl font-bold text-brand-gold">
                    {notifications.filter((n) => !n.read).length}
                  </p>
                </div>
              </div>
            )}

            {tab === "orders" && (
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <p className="text-sm text-white/70">No orders placed yet.</p>
                ) : (
                  orders.map((o) => (
                    <div
                      key={o._id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs"
                    >
                      <div>
                        <p className="font-bold text-sm">{formatShortId(o._id)}</p>
                        <p className="text-white/65">
                          {formatDate(o.createdAt)} · {o.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-brand-gold">
                          {formatCurrency(o.amount, o.currency)}
                        </span>
                        <Button asChild size="sm" variant="ivory">
                          <Link href="/track-order">Track</Link>
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "wishlist" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(wishlist?.products ?? []).map((p) => (
                  <Link
                    key={p._id}
                    href={`/shop/${p._id}`}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10"
                  >
                    <p className="font-semibold text-sm">{p.productName}</p>
                    <p className="mt-1 text-xs text-brand-gold">{formatCurrency(p.price)}</p>
                  </Link>
                ))}
              </div>
            )}

            {tab === "profile" && (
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
                className="max-w-lg space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-gold/50 bg-white/10 text-sm font-bold text-brand-gold">
                    {avatarPreview || user.avatar?.url ? (
                      <img
                        src={avatarPreview || user.avatar?.url}
                        alt={user.firstName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>
                        {user.firstName?.[0]}
                        {user.lastName?.[0]}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <Label className="text-white/80">Update Profile Picture</Label>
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
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-white/80">First Name</Label>
                    <Input
                      className="text-brand-black"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-white/80">Last Name</Label>
                    <Input
                      className="text-brand-black"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-white/80">Phone</Label>
                  <Input
                    className="text-brand-black"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-white/80">Address</Label>
                  <Input
                    className="text-brand-black"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <Button type="submit" variant="gold" disabled={updateProfile.isPending}>
                  {updateProfile.isPending ? "Saving..." : "Save Profile"}
                </Button>
              </form>
            )}

            {tab === "security" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await changePassword.mutateAsync({ currentPassword, newPassword });
                  setCurrentPassword("");
                  setNewPassword("");
                }}
                className="max-w-md space-y-4"
              >
                <div className="space-y-1">
                  <Label className="text-white/80">Current Password</Label>
                  <PasswordInput
                    className="text-brand-black"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-white/80">New Password</Label>
                  <PasswordInput
                    className="text-brand-black"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" variant="gold" disabled={changePassword.isPending}>
                  {changePassword.isPending ? "Updating..." : "Update Password"}
                </Button>
              </form>
            )}

            {tab === "notifications" && (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n._id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs"
                  >
                    <p className="font-semibold text-brand-gold">{n.title}</p>
                    <p className="mt-1 text-white/75">{n.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </StorefrontLayout>
  );
}

