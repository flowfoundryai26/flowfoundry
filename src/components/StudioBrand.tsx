import Image from "next/image";
import Link from "next/link";

export default function StudioBrand() {
  return (
    <Link
      className="studio-brand"
      href="/#home"
      aria-label="FlowFoundry AI Solutions, home"
    >
      <Image src="/logo.png" width={44} height={44} sizes="44px" alt="" />
      <span>
        FlowFoundry <small>AI SOLUTIONS</small>
      </span>
    </Link>
  );
}
