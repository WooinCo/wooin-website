import Image from "next/image";

interface LogoProps {
  variant?: "full" | "icon";
  light?: boolean;
  className?: string;
}

export default function Logo({
  light = false,
  className = "",
}: LogoProps) {
  return (
    <div className={`overflow-hidden ${className}`} style={{ height: "68px", width: "118px" }}>
      <Image
        src={light ? "/images/logo-white.png" : "/images/logo-navy.png"}
        alt="(주)우인산업 로고"
        width={1105}
        height={493}
        style={{ height: "68px", width: "auto", marginLeft: "-32px", maxWidth: "none" }}
        priority
      />
    </div>
  );
}
