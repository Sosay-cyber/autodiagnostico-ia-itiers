import { Check, Copy, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { ItiersLogo } from "./ItiersLogo";

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QrModal({ isOpen, onClose }: QrModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const targetUrl =
    typeof window !== "undefined" ? `${window.location.origin}/` : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl border border-gray-100 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar QR"
          className="absolute top-5 right-5 p-1.5 text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <ItiersLogo className="h-8 w-auto" />
        </div>

        <h2 className="text-2xl font-extrabold text-[#2B2B2B]">
          Escaneá para iniciar el diagnóstico
        </h2>
        <p className="mt-1.5 text-sm text-gray-500">
          10 preguntas rápidas desde tu celular, sin registro.
        </p>

        <div className="mt-6 inline-flex p-5 rounded-2xl border border-gray-200 bg-white shadow-xs">
          <QRCodeSVG value={targetUrl} size={220} level="M" />
        </div>

        <div className="mt-6 flex items-center gap-2">
          <div className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-600 truncate">
            {targetUrl}
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-[#2B2B2B] shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-itiers-orange" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar enlace
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
