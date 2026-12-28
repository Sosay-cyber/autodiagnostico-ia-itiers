import { useState } from "react";

const LOCAL_LOGO = "/assets/aistudio/Logo_itiers_color_92ff75b7.png";
const FALLBACK_LOGO =
  "https://autodiagnostico-flota-itiers.vercel.app/assets/aistudio/Logo_itiers_color_92ff75b7.png";

export function ItiersLogo({ className = "h-8 w-auto" }: { className?: string }) {
  const [src, setSrc] = useState(LOCAL_LOGO);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-lg font-extrabold tracking-tight text-[#2B2B2B]">
        itiers <span className="font-medium text-itiers-orange">DATA SENSE</span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="Itiers Data Sense"
      className={className}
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
