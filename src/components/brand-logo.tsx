import Image from "next/image";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return <Image src="/images/company-wordmark.webp" alt={business.name} width={909} height={182}
    sizes="180px" className={cn("h-auto w-40 rounded-lg bg-white px-3 py-2 sm:w-44", className)} />;
}
