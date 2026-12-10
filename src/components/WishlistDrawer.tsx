import { Heart, MessageCircle, Trash2, X } from "lucide-react";
import { useRef } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { PLACEHOLDER_PRODUCTS, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveItem: (id: string) => void;
  onClear: () => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveItem,
  onClear,
}: WishlistDrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(isOpen, drawerRef, onClose);

  if (!isOpen) return null;

  const savedProducts = PLACEHOLDER_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const waMessage = [
    `Hello ${SITE_CONFIG.brandName}, here is my Wishlist from your website:`,
    ...savedProducts.map(
      (item, idx) => `${idx + 1}. ${item.name} (${item.categoryLabel}, Age ${item.ageGroup})`
    ),
    "",
    "Could you please confirm current stock and prices?",
  ].join("\n");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="My Wishlist"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-[#151A3D]/60 backdrop-blur-xs"
    >
      <div
        ref={drawerRef}
        className="flex h-full w-full max-w-md flex-col justify-between bg-[#FFF9F0] p-5 sm:p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#151A3D]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 fill-[#FF6B57] text-[#FF6B57]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#151A3D]">
              My Wishlist (<span className="tabular-nums">{savedProducts.length}</span>)
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close wishlist drawer"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#151A3D]/15 bg-white text-[#151A3D] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="my-4 flex-1 overflow-y-auto space-y-3 pr-1">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <p className="font-display text-lg font-bold text-[#151A3D]">
                Your wishlist is empty
              </p>
              <p className="mt-2 text-sm text-[#5A5F7A]">
                Tap the heart icon on any toy card in the catalog to save items and send them
                together on WhatsApp.
              </p>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#151A3D]/10 bg-white p-4"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#5A5F7A]">
                    {item.categoryLabel} · Age {item.ageGroup}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#151A3D]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A5F7A]">{item.priceDisplay}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => onRemoveItem(item.id)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#5A5F7A] hover:bg-[#FFEBE8] hover:text-[#FF6B57] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#151A3D]/10 pt-4 space-y-3">
          <p className="text-xs text-[#5A5F7A]">
            Availability and prices are confirmed on WhatsApp. No online payment.
          </p>
          {savedProducts.length > 0 && (
            <div className="flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent("wishlist_send", { count: savedProducts.length });
                  trackEvent("whatsapp_click", { source: "wishlist_drawer" });
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-3 text-sm font-bold text-[#151A3D] hover:bg-[#f7bd26] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send my wishlist on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClear}
                className="min-h-[40px] rounded-xl text-xs font-bold text-[#5A5F7A] hover:text-[#151A3D] cursor-pointer"
              >
                Clear list
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
