"use client";

import { FaWhatsapp, FaEnvelope, FaTimes } from "react-icons/fa";

export default function OrderModal({ isOpen, onClose, onWhatsApp, onEmail }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/10 backdrop-blur-sm rounded-[20px]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 animate-slideUp">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Order via</h3>
          <button onClick={onClose}>
            <FaTimes className="text-xl cursor-pointer" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={onWhatsApp}
            className="flex items-center gap-3 p-4 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition cursor-pointer"
          >
            <FaWhatsapp className="text-xl" />
            WhatsApp
          </button>

          <button
            onClick={onEmail}
            className="flex items-center gap-3 p-4 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition cursor-pointer"
          >
            <FaEnvelope className="text-xl" />
            Email
          </button>
        </div>
      </div>
    </div>
  );
}
