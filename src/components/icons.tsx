
import type { SVGProps } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function AscendLogo(props: SVGProps<SVGSVGElement> & { width?: number; height?: number; }) {
  const { width = 24, height = 24, className, ...rest } = props;
  return (
    <div style={{ width, height }} className={cn("relative", className)} {...rest}>
      <Image
        src="https://i.imgur.com/4O0snwm.png"
        alt="Ascend Peptides Logo"
        fill
        sizes={`${width}px`}
        className="object-contain"
      />
    </div>
  );
}

export function AscendFooterLogo(props: SVGProps<SVGSVGElement> & { width?: number; height?: number; }) {
  const { width = 24, height = 24, className, ...rest } = props;
  return (
    <div style={{ width, height }} className={cn("relative", className)} {...rest}>
      <Image
        src="https://i.imgur.com/34iIo1p.png"
        alt="Ascend Peptides Logo"
        fill
        sizes={`${width}px`}
        className="object-contain"
      />
    </div>
  );
}

export function TikTok(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.28-1.1-.63-1.62-1.03V16.5c0 2.29-1.49 4.32-3.72 4.9-2.23.59-4.59-.22-5.99-2.09-1.4-1.87-1.64-4.59-.59-6.68 1.05-2.09 3.32-3.59 5.82-3.54V.02Z"/>
    </svg>
  );
}

export function WhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.39 1.29 4.83L2 22l5.42-1.41c1.38.78 2.96 1.21 4.62 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.9-9.91-9.9zM17 14.2c-.22-.11-.59-.28-1.3-.6-1.43-.68-2.43-1.07-2.63-1.18-.2-.1-.4-.15-.55-.15-.3 0-.58.07-.79.31-.21.24-.79.93-.97 1.13s-.36.22-.66.07c-1.13-.55-2.14-1.2-2.9-2.06-.59-.68-1.03-1.5-1.18-1.77-.15-.27-.03-.42.09-.57.11-.13.24-.31.36-.47.12-.15.18-.27.27-.45.1-.18.04-.36-.02-.48s-.55-1.32-.75-1.81c-.2-.48-.4-.42-.55-.42-.13 0-.28-.02-.42-.02-.15 0-.39.05-.58.27-.2.22-.75.74-.75 1.81s.77 2.1 1.07 2.56c.3.47 1.55 2.92 3.8 4.03.5.26.9.41 1.21.52.5.18.96.15 1.32.1.4-.06 1.3-.53 1.48-1.07.19-.53.19-1 .13-1.07-.06-.07-.22-.12-.47-.24z"/>
    </svg>
  );
}
