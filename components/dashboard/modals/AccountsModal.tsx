"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeftRight, Copy, Gift } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";

interface AccountsModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Opens the dashboard's Transfer (deposited ⇄ profit) modal. */
  onTransfer: () => void;
}

interface CopyTradesResponse {
  copying: { trader_id: number }[];
}

const GREEN = "#16a34a";

const ITEM =
  "w-full text-left rounded-xl p-4 bg-[rgba(22,163,74,0.06)] dark:bg-[rgba(22,163,74,0.05)] border border-[rgba(22,163,74,0.2)] dark:border-[rgba(22,163,74,0.14)] transition-opacity hover:opacity-90";

function ItemIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[rgba(22,163,74,0.12)]">
      {children}
    </div>
  );
}

export default function AccountsModal({ isOpen, onClose, onTransfer }: AccountsModalProps) {
  const router = useRouter();
  const [portfolioLoading, setPortfolioLoading] = useState(false);

  if (!isOpen) return null;

  const handleTransfer = () => {
    onClose();
    onTransfer();
  };

  // Straight to the Portfolio tab of the trader the user is currently
  // following; to the trader list when they aren't following anyone yet.
  const handlePortfolio = async () => {
    if (portfolioLoading) return;
    setPortfolioLoading(true);
    try {
      const data = await api.get<CopyTradesResponse>("/api/dashboard/copy-trades/");
      const traderId = data?.copying?.[0]?.trader_id;
      onClose();
      router.push(traderId ? `/traders/${traderId}?tab=portfolio` : "/traders");
    } catch {
      toast.error("Something went wrong", { description: "Couldn't check your copied trader. Please try again." });
    } finally {
      setPortfolioLoading(false);
    }
  };

  const handleReferral = () => {
    onClose();
    router.push("/referral");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Sheet on mobile, centered card from sm up */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full sm:max-w-[360px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#0a0a0a] dark:shadow-card-dark"
        >
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#001011] dark:text-white">Accounts</h3>
              <button
                onClick={onClose}
                aria-label="Close"
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-[#f0f0ec] dark:bg-white/5 text-[#888888] dark:text-white/55 hover:text-[#001011] dark:hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="h-px mb-4 bg-[#e5e5e5] dark:bg-white/[0.07]" />

            <div className="space-y-3">
              {/* Transfer */}
              <button onClick={handleTransfer} className={ITEM}>
                <div className="flex items-center gap-3">
                  <ItemIcon><ArrowLeftRight className="w-[18px] h-[18px]" style={{ color: GREEN }} /></ItemIcon>
                  <div>
                    <p className="text-[14px] font-bold text-[#001011] dark:text-white">Transfer</p>
                    <p className="text-[11px] text-[#888888] dark:text-white/45">Move funds between accounts</p>
                  </div>
                </div>
              </button>

              {/* Portfolio Copying */}
              <button
                onClick={handlePortfolio}
                disabled={portfolioLoading}
                className={`${ITEM} ${portfolioLoading ? "opacity-60 cursor-wait" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <ItemIcon><Copy className="w-[18px] h-[18px]" style={{ color: GREEN }} /></ItemIcon>
                  <div>
                    <p className="text-[14px] font-bold text-[#001011] dark:text-white">Portfolio Copying</p>
                    <p className="text-[11px] text-[#888888] dark:text-white/45">Copy an expert&apos;s stock portfolio</p>
                  </div>
                </div>
              </button>

              {/* Referral */}
              <button onClick={handleReferral} className={ITEM}>
                <div className="flex items-center gap-3">
                  <ItemIcon><Gift className="w-[18px] h-[18px]" style={{ color: GREEN }} /></ItemIcon>
                  <div>
                    <p className="text-[14px] font-bold text-[#001011] dark:text-white">Referral</p>
                    <p className="text-[11px] text-[#888888] dark:text-white/45">Invite friends and earn rewards</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
