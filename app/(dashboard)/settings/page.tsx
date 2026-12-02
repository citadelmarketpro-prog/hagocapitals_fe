"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Shield, Wallet, X, Loader2, Eye, EyeOff, ShieldCheck, Trash2 } from "lucide-react";
import DashNav from "@/components/DashNav";
import { api, ApiError } from "@/lib/api";
import type { SavedPaymentMethod } from "@/components/dashboard/modals/types";

type Tab = "profile" | "security" | "payment";
type EditType = "name" | "bio" | "password" | "payment" | "disable2fa" | null;

const VALID_TABS: Tab[] = ["profile", "security", "payment"];

interface Settings {
 account_id: string | null;
 first_name: string;
 last_name: string;
 email: string;
 bio: string;
 kyc_status: string;
 two_factor_enabled: boolean;
}

export default function SettingsPage() {
 return (
 <Suspense fallback={
 <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0] dark:bg-black">
 <Loader2 className="w-7 h-7 text-[#06811d] animate-spin" />
 </div>
 }>
 <SettingsContent />
 </Suspense>
 );
}

function SettingsContent() {
 const router = useRouter();
 const searchParams = useSearchParams();
 const tabParam = searchParams.get("tab");
 const initialTab: Tab = VALID_TABS.includes(tabParam as Tab) ? (tabParam as Tab) : "profile";
 const [activeTab, setActiveTabState] = useState<Tab>(initialTab);

 function setActiveTab(tab: Tab) {
 setActiveTabState(tab);
 router.replace(`/settings?tab=${tab}`, { scroll: false });
 }
 const [editType, setEditType] = useState<EditType>(null);
 const [loading, setLoading] = useState(true);
 const [updating, setUpdating] = useState(false);
 const [error, setError] = useState<string | null>(null);
 const [successMessage, setSuccessMessage] = useState<string | null>(null);
 const [settings, setSettings] = useState<Settings | null>(null);
 const [paymentMethods, setPaymentMethods] = useState<SavedPaymentMethod[] | null>(null);
 const [paymentLoading, setPaymentLoading] = useState(false);
 const [editingWallet, setEditingWallet] = useState<SavedPaymentMethod | null>(null);
 const [removingWalletId, setRemovingWalletId] = useState<number | null>(null);
 const [togglingTwoFactor, setTogglingTwoFactor] = useState(false);

 const [form, setForm] = useState({
 firstName: "", lastName: "", bio: "",
 oldPassword: "", newPassword: "", confirmPassword: "",
 paymentAddress: "", disable2faPassword: "",
 });

 useEffect(() => { fetchSettings(); }, []);

 useEffect(() => {
 if (activeTab === "payment" && paymentMethods === null) fetchPaymentMethods();
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [activeTab]);

 async function fetchPaymentMethods() {
 try {
 setPaymentLoading(true);
 const data = await api.get<SavedPaymentMethod[]>("/api/payment-methods/");
 setPaymentMethods(data);
 } catch {
 setPaymentMethods([]);
 } finally {
 setPaymentLoading(false);
 }
 }

 async function removePaymentMethod(walletId: number) {
 setRemovingWalletId(walletId);
 try {
 await api.delete(`/api/payment-methods/${walletId}/`);
 setPaymentMethods((prev) =>
 prev?.map((m) => (m.wallet_id === walletId ? { ...m, address: "", has_method: false } : m)) ?? prev
 );
 } catch {
 // best-effort — leave list as-is on failure
 } finally {
 setRemovingWalletId(null);
 }
 }

 async function fetchSettings() {
 try {
 setLoading(true);
 setError(null);
 const data = await api.get<Settings>("/api/auth/me/");
 setSettings(data);
 } catch {
 setError("Failed to load settings. Please try again.");
 } finally {
 setLoading(false);
 }
 }

 function openEdit(type: EditType, wallet?: SavedPaymentMethod) {
 if (!settings) return;
 if (type === "name") setForm((f) => ({ ...f, firstName: settings.first_name, lastName: settings.last_name }));
 if (type === "bio") setForm((f) => ({ ...f, bio: settings.bio }));
 if (type === "password") setForm((f) => ({ ...f, oldPassword: "", newPassword: "", confirmPassword: "" }));
 if (type === "disable2fa") setForm((f) => ({ ...f, disable2faPassword: "" }));
 if (type === "payment" && wallet) {
 setEditingWallet(wallet);
 setForm((f) => ({ ...f, paymentAddress: wallet.address }));
 }
 setEditType(type);
 setError(null);
 setSuccessMessage(null);
 }

 async function handleEnableTwoFactor() {
 if (!settings || togglingTwoFactor) return;
 setTogglingTwoFactor(true);
 setError(null);
 setSuccessMessage(null);
 try {
 await api.post("/api/auth/2fa/enable/");
 setSettings((s) => (s ? { ...s, two_factor_enabled: true } : s));
 setSuccessMessage("Two-factor authentication enabled.");
 } catch (err) {
 setError(err instanceof ApiError ? err.detail : "Something went wrong. Please try again.");
 } finally {
 setTogglingTwoFactor(false);
 }
 }

 function closeEdit() {
 setEditType(null);
 setEditingWallet(null);
 setError(null);
 setSuccessMessage(null);
 }

 async function handleUpdate() {
 if (!editType) return;
 setUpdating(true);
 setError(null);
 setSuccessMessage(null);
 try {
 if (editType === "password") {
 if (form.newPassword !== form.confirmPassword) {
 setError("New passwords do not match.");
 setUpdating(false);
 return;
 }
 await api.post("/api/auth/password/change/", {
 old_password: form.oldPassword,
 password: form.newPassword,
 password2: form.confirmPassword,
 });
 setSuccessMessage("Password changed successfully.");
 } else if (editType === "disable2fa") {
 if (!form.disable2faPassword) {
 setError("Please enter your password.");
 setUpdating(false);
 return;
 }
 await api.post("/api/auth/2fa/disable/", { password: form.disable2faPassword });
 setSettings((s) => (s ? { ...s, two_factor_enabled: false } : s));
 setSuccessMessage("Two-factor authentication disabled.");
 } else if (editType === "payment") {
 if (!editingWallet) return;
 const address = form.paymentAddress.trim();
 if (!address) {
 setError("Please enter a wallet address.");
 setUpdating(false);
 return;
 }
 const saved = await api.post<Omit<SavedPaymentMethod, "has_method">>("/api/payment-methods/save/", {
 wallet_id: editingWallet.wallet_id,
 address,
 });
 setPaymentMethods((prev) =>
 prev?.map((m) => (m.wallet_id === saved.wallet_id ? { ...saved, has_method: true } : m)) ?? prev
 );
 setSuccessMessage("Payment address saved.");
 } else {
 const body =
 editType === "name" ? { first_name: form.firstName, last_name: form.lastName } :
 { bio: form.bio };
 const updated = await api.patch<Settings>("/api/auth/me/", body);
 setSettings(updated);
 setSuccessMessage("Updated successfully.");
 }
 setTimeout(closeEdit, 1200);
 } catch (err) {
 setError(err instanceof ApiError ? err.detail : "Something went wrong. Please try again.");
 } finally {
 setUpdating(false);
 }
 }

 if (loading) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0] dark:bg-black">
 <Loader2 className="w-7 h-7 text-[#06811d] animate-spin" />
 </div>
 );
 }

 if (!settings) {
 return (
 <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f5f5f0] dark:bg-black">
 <p className="text-[13px] text-[#888888] dark:text-white/55">{error ?? "Failed to load settings"}</p>
 <button onClick={fetchSettings} className="h-10 px-5 rounded-full text-[13px] font-bold text-white bg-[#06811d] hover:opacity-90 transition-opacity">
 Retry
 </button>
 </div>
 );
 }

 return (
 <div className="min-h-screen bg-[#f5f5f0] dark:bg-black">
 <DashNav />

 <div className="max-w-[880px] mx-auto px-4 sm:px-6 py-8">
 {/* Header */}
 <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
 <div>
 <h1 className="text-[20px] sm:text-[22px] font-bold text-[#001011] dark:text-white">Account Settings</h1>
 <p className="text-[13px] text-[#666666] dark:text-white/80 mt-0.5">
 Manage your profile and account security
 </p>
 </div>
 <button
 onClick={() => router.push("/profile")}
 className="flex items-center gap-2 h-10 px-5 rounded-full text-[13px] font-bold text-[#001011] dark:text-white border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark bg-white dark:bg-[#0a0a0a] hover:bg-[#f8f8f8] dark:hover:bg-white/5 transition-colors"
 >
 <Eye className="w-4 h-4" />
 View Profile
 </button>
 </div>

 {/* Global message */}
 {successMessage && editType === null && (
 <div className="mb-4 px-4 py-3 rounded-xl text-[13px] bg-[#eaf5f0] dark:bg-[#06811d]/10 text-[#06811d]">
 {successMessage}
 </div>
 )}
 {error && editType === null && (
 <div className="mb-4 px-4 py-3 rounded-xl text-[13px] bg-[#fee2e2]/60 dark:bg-red-500/10 text-[#dc2626]">
 {error}
 </div>
 )}

 {/* Tabs */}
 <div className="flex gap-2 mb-5">
 {([
 ["profile", "Profile", User],
 ["security", "Security", Shield],
 ["payment", "Payment", Wallet],
 ] as const).map(([tab, label, Icon]) => (
 <button
 key={tab}
 onClick={() => setActiveTab(tab)}
 className={`flex items-center gap-2 h-10 px-5 rounded-full text-[13px] font-semibold transition-colors ${
 activeTab === tab
 ? "text-white bg-[#06811d]"
 : "text-[#555555] dark:text-white/80 bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark hover:bg-[#f8f8f8] dark:hover:bg-white/5"
 }`}
 >
 <Icon className="w-4 h-4" />
 {label}
 </button>
 ))}
 </div>

 {/* Profile tab */}
 {activeTab === "profile" && (
 <div className="flex flex-col gap-3">
 <SettingsRow label="Account ID" value={settings.account_id || "—"} />
 <SettingsRow label="Full Name" value={`${settings.first_name} ${settings.last_name}`.trim() || "Not set"} onEdit={() => openEdit("name")} />
 <SettingsRow label="Bio" value={settings.bio || "Not set"} onEdit={() => openEdit("bio")} />
 <SettingsRow label="Email" value={settings.email} />
 </div>
 )}

 {/* Security tab */}
 {activeTab === "security" && (
 <div className="flex flex-col gap-3">
 <SettingsRow label="Login Email" value={settings.email} />
 <SettingsRow label="Password" value="••••••••" editLabel="Change" onEdit={() => openEdit("password")} />

 <div className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark p-5">
 <div className="flex items-start gap-3">
 <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[#eaf5f0] dark:bg-[#06811d]/10 text-[#06811d]">
 <ShieldCheck className="w-4.5 h-4.5" />
 </div>
 <div className="flex-1 min-w-0">
 <p className="text-[13.5px] font-semibold text-[#001011] dark:text-white mb-1">Two-Factor Authentication</p>
 <p className="text-[12.5px] text-[#666666] dark:text-white/80 leading-relaxed">
 {settings.two_factor_enabled
 ? "Enabled. We'll email you a code to confirm every sign-in."
 : "Add an extra layer of security — we'll email you a code to confirm each sign-in."}
 </p>
 </div>
 <ToggleSwitch
 checked={settings.two_factor_enabled}
 disabled={togglingTwoFactor}
 onChange={(next) => {
 if (next) handleEnableTwoFactor();
 else openEdit("disable2fa");
 }}
 />
 </div>
 </div>

 <div className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark p-5">
 <div className="flex items-start gap-3 mb-3">
 <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[#eaf5f0] dark:bg-[#06811d]/10 text-[#06811d]">
 <ShieldCheck className="w-4.5 h-4.5" />
 </div>
 <div className="flex-1">
 <p className="text-[13.5px] font-semibold text-[#001011] dark:text-white mb-1">Identity Verification</p>
 <p className="text-[12.5px] text-[#666666] dark:text-white/80 leading-relaxed">
 {settings.kyc_status === "approved"
 ? "Your identity has been verified."
 : settings.kyc_status === "submitted" || settings.kyc_status === "under_review"
 ? "Your KYC is awaiting approval. We'll notify you once it has been reviewed."
 : settings.kyc_status === "rejected"
 ? "Your KYC was rejected. Please resubmit with corrected information."
 : "Verify your identity to unlock full account features."}
 </p>
 </div>
 </div>
 {(settings.kyc_status === "not_submitted" || settings.kyc_status === "rejected") && (
 <button
 onClick={() => router.push("/kyc")}
 className={`h-9 px-4 rounded-full text-[12px] font-bold text-white hover:opacity-90 transition-opacity ${
 settings.kyc_status === "rejected" ? "bg-[#dc2626]" : "bg-[#06811d]"
 }`}
 >
 {settings.kyc_status === "rejected" ? "Redo KYC" : "Go to KYC"}
 </button>
 )}
 </div>
 </div>
 )}

 {/* Payment tab */}
 {activeTab === "payment" && (
 <div className="flex flex-col gap-3">
 <p className="text-[12.5px] text-[#666666] dark:text-white/80 -mt-1 mb-1">
 Save a withdrawal address for each currency so it auto-fills the next time you withdraw.
 </p>

 {paymentLoading && paymentMethods === null ? (
 <div className="flex items-center justify-center py-16">
 <Loader2 className="w-6 h-6 text-[#06811d] animate-spin" />
 </div>
 ) : !paymentMethods || paymentMethods.length === 0 ? (
 <div className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark p-6 text-center">
 <p className="text-[13px] text-[#888888] dark:text-white/55">No wallets available yet.</p>
 </div>
 ) : (
 paymentMethods.map((m) => (
 <div
 key={m.wallet_id}
 className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
 >
 <div className="flex items-center gap-3 min-w-0">
 <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 overflow-hidden bg-[#eaf5f0] dark:bg-[#06811d]/10 text-[11px] font-bold text-[#06811d]">
 {m.icon_url
 // eslint-disable-next-line @next/next/no-img-element
 ? <img src={m.icon_url} alt={m.symbol} className="w-full h-full object-cover" />
 : m.symbol.slice(0, 3)}
 </div>
 <div className="min-w-0">
 <p className="text-[13.5px] font-semibold text-[#001011] dark:text-white">
 {m.symbol}{m.network ? ` (${m.network})` : ""}
 </p>
 <p className="text-[12px] text-[#888888] dark:text-white/55 truncate">
 {m.has_method ? m.address : "No address saved"}
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
 {m.has_method && (
 <button
 onClick={() => removePaymentMethod(m.wallet_id)}
 disabled={removingWalletId === m.wallet_id}
 className="w-9 h-9 rounded-full flex items-center justify-center text-[#888888] dark:text-white/55 hover:text-[#dc2626] hover:bg-[#fee2e2]/50 dark:hover:bg-red-500/10 transition-colors disabled:opacity-50"
 title="Remove address"
 >
 {removingWalletId === m.wallet_id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
 </button>
 )}
 <button
 onClick={() => openEdit("payment", m)}
 className="h-9 px-4 rounded-full text-[12px] font-bold text-white bg-[#06811d] hover:opacity-90 transition-opacity"
 >
 {m.has_method ? "Edit" : "Add"}
 </button>
 </div>
 </div>
 ))
 )}
 </div>
 )}
 </div>

 {/* Edit modal */}
 {editType && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={closeEdit}>
 <div
 className="w-full max-w-[400px] rounded-3xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark shadow-2xl p-6"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="flex items-center justify-between mb-4">
 <h3 className="text-[16px] font-bold text-[#001011] dark:text-white">
 {editType === "name" && "Edit Name"}
 {editType === "bio" && "Edit Bio"}
 {editType === "password" && "Change Password"}
 {editType === "disable2fa" && "Disable Two-Factor Authentication"}
 {editType === "payment" && `${editingWallet?.symbol ?? ""} Address`}
 </h3>
 <button onClick={closeEdit} className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-[#f0f0ec] dark:bg-white/5 text-[#888888] dark:text-white/55 hover:text-[#001011] dark:hover:text-white transition-colors">
 <X className="w-4 h-4" />
 </button>
 </div>

 {successMessage && (
 <div className="mb-4 px-3 py-2.5 rounded-lg text-[12.5px] bg-[#eaf5f0] dark:bg-[#06811d]/10 text-[#06811d]">
 {successMessage}
 </div>
 )}
 {error && (
 <div className="mb-4 px-3 py-2.5 rounded-lg text-[12.5px] bg-[#fee2e2]/60 dark:bg-red-500/10 text-[#dc2626]">
 {error}
 </div>
 )}

 <div className="flex flex-col gap-3">
 {editType === "name" && (
 <>
 <Field label="First Name" value={form.firstName} onChange={(v) => setForm((f) => ({ ...f, firstName: v }))} />
 <Field label="Last Name" value={form.lastName} onChange={(v) => setForm((f) => ({ ...f, lastName: v }))} />
 </>
 )}
 {editType === "bio" && (
 <div>
 <label className="block text-[12px] font-medium text-[#001011] dark:text-white mb-1.5">Bio</label>
 <textarea
 rows={3}
 value={form.bio}
 onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
 className="w-full px-4 py-2.5 rounded-xl text-[13px] resize-none bg-[#f5f5ef] dark:bg-white/5 border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark text-[#001011] dark:text-white outline-none focus:border-[#06811d] transition-colors"
 />
 </div>
 )}
 {editType === "password" && (
 <>
 <Field label="Current Password" type="password" value={form.oldPassword} onChange={(v) => setForm((f) => ({ ...f, oldPassword: v }))} />
 <Field label="New Password" type="password" value={form.newPassword} onChange={(v) => setForm((f) => ({ ...f, newPassword: v }))} />
 <Field label="Confirm New Password" type="password" value={form.confirmPassword} onChange={(v) => setForm((f) => ({ ...f, confirmPassword: v }))} />
 </>
 )}
 {editType === "payment" && (
 <Field
 label={`${editingWallet?.symbol ?? "Wallet"} receiving address`}
 value={form.paymentAddress}
 onChange={(v) => setForm((f) => ({ ...f, paymentAddress: v }))}
 />
 )}
 {editType === "disable2fa" && (
 <>
 <p className="text-[12.5px] text-[#666666] dark:text-white/80 -mt-1">
 Enter your password to confirm turning off two-factor authentication.
 </p>
 <Field
 label="Password"
 type="password"
 value={form.disable2faPassword}
 onChange={(v) => setForm((f) => ({ ...f, disable2faPassword: v }))}
 />
 </>
 )}
 </div>

 <div className="flex gap-3 mt-5">
 <button
 onClick={handleUpdate}
 disabled={updating}
 className="flex-1 h-11 rounded-full text-[13px] font-bold text-white bg-[#06811d] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
 >
 {updating ? <><Loader2 className="w-4 h-4 animate-spin" />Updating…</> : "Update"}
 </button>
 <button
 onClick={closeEdit}
 disabled={updating}
 className="flex-1 h-11 rounded-full text-[13px] font-bold text-[#001011] dark:text-white border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark bg-white dark:bg-[#0a0a0a] hover:bg-[#f8f8f8] dark:hover:bg-white/5 transition-colors disabled:opacity-50"
 >
 Cancel
 </button>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}

function SettingsRow({ label, value, editLabel = "Edit", onEdit }: { label: string; value: string; editLabel?: string; onEdit?: () => void }) {
 return (
 <div className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
 <div className="flex-1 min-w-0">
 <p className="text-[11.5px] text-[#888888] dark:text-white/55 mb-1">{label}</p>
 <p className="text-[13.5px] font-semibold text-[#001011] dark:text-white truncate">{value}</p>
 </div>
 {onEdit && (
 <button
 onClick={onEdit}
 className="h-9 px-4 rounded-full text-[12px] font-bold text-white bg-[#06811d] hover:opacity-90 transition-opacity self-start sm:self-auto shrink-0"
 >
 {editLabel}
 </button>
 )}
 </div>
 );
}

function ToggleSwitch({ checked, onChange, disabled }: { checked: boolean; onChange: (next: boolean) => void; disabled?: boolean }) {
 return (
 <button
 type="button"
 role="switch"
 aria-checked={checked}
 disabled={disabled}
 onClick={() => onChange(!checked)}
 className={`relative shrink-0 w-11 h-6 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
 checked ? "bg-[#06811d]" : "bg-[#e5e5e5] dark:bg-white/10"
 }`}
 >
 <span
 className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white dark:bg-[#0a0a0a] shadow transition-transform ${
 checked ? "translate-x-5" : "translate-x-0"
 }`}
 />
 </button>
 );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
 const [visible, setVisible] = useState(false);
 const isPassword = type === "password";

 return (
 <div>
 <label className="block text-[12px] font-medium text-[#001011] dark:text-white mb-1.5">{label}</label>
 <div className="relative">
 <input
 type={isPassword && visible ? "text" : type}
 value={value}
 onChange={(e) => onChange(e.target.value)}
 className={`w-full px-4 py-2.5 rounded-xl text-[13px] bg-[#f5f5ef] dark:bg-white/5 border border-[#e5e5e5] dark:border-transparent dark:shadow-card-dark text-[#001011] dark:text-white outline-none focus:border-[#06811d] transition-colors ${isPassword ? "pr-11" : ""}`}
 />
 {isPassword && (
 <button
 type="button"
 onClick={() => setVisible((v) => !v)}
 tabIndex={-1}
 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] dark:text-white/55 hover:text-[#001011] dark:hover:text-white transition-colors"
 aria-label={visible ? "Hide password" : "Show password"}
 >
 {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
 </button>
 )}
 </div>
 </div>
 );
}
