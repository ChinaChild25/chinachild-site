import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site-config";
import type { ReactNode } from "react";
import { HskTestProvider } from "@/lib/hsk-test/state";

// Private test steps share the landing preview. Never include a student's result.
const images = [{
  url: absoluteUrl("/chinese/hsk-test/opengraph-image"),
  width: 1200, height: 630, alt: "Узнайте свой уровень китайского",
}];

export const metadata: Metadata = {
  openGraph: { url: absoluteUrl("/chinese/hsk-test"), images },
  twitter: { card: "summary_large_image", images },
};

export default function HskTestLayout({ children }: { children: ReactNode }) {
  return <HskTestProvider>{children}</HskTestProvider>;
}
