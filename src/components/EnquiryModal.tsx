import { X } from "lucide-react";
import { useRef } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { EnquiryForm } from "./EnquiryForm";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(isOpen, modalRef, onClose);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send Store Enquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151A3D]/65 p-4 backdrop-blur-xs"
    >
      <div
        ref={modalRef}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-[#FFF9F0] p-5 sm:p-7 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#151A3D]/10 pb-3">
          <h2 className="font-display text-xl font-bold text-[#151A3D]">
            Send a Toy Enquiry
          </h2>
          <button
            type="button"
            aria-label="Close enquiry modal"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#151A3D]/15 bg-white text-[#151A3D] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <EnquiryForm defaultType="Toy availability" onSuccessClose={onClose} />
      </div>
    </div>
  );
}
