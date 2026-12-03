import Image from "next/image";
import { logo, logoWhite, site } from "@/lib/site";
export default function Logo({ className = "h-14 w-auto", white = false }: { className?: string; white?: boolean }) {
  return <Image src={white ? logoWhite : logo} alt={site.name} width={660} height={429} priority className={className} />;
}
