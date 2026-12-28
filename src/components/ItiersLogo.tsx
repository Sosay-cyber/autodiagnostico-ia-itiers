import { useState } from "react";

const LOCAL_LOGO = "/assets/aistudio/Logo_itiers_color_92ff75b7.png";
const FALLBACK_LOGO =
  "https://autodiagnostico-flota-itiers.vercel.app/assets/aistudio/Logo_itiers_color_92ff75b7.png";

export function ItiersLogo({ className: _className }: { className?: string }) {
  const [src, setSrc] = useState(LOCAL_LOGO);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-xl font-extrabold tracking-tight text-[#2B2B2B]">
        itiers <span className="font-medium text-itiers-orange">DATA SENSE</span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="Itiers Data Sense"
      className="h-11 sm:h-12 w-auto object-contain"
      onError={() => {
        if (src === LOCAL_LOGO) {
          setSrc(FALLBACK_LOGO);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
