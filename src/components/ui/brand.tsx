import Image from "next/image";

export default function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={footer ? "brand brand--footer" : "brand"}
      aria-label="DION Fine Silver Jewellery, back to top"
    >
      <Image
        src="/images/dion-logo.png"
        alt="DION Fine Silver Jewellery"
        width={210}
        height={84}
        sizes={footer ? "170px" : "(max-width: 600px) 155px, 210px"}
        preload={!footer}
      />
    </a>
  );
}
