import Image from "next/image";
import { LICENSE_DETAILS } from "@/lib/site-config";

/** Ракурсы одной папки: сверху, под углом, крупно (на розовом), на свету, на второй папке. */
export type FolderAngle = "top" | "side" | "close" | "lit" | "stack";

const FILES: Record<FolderAngle, number> = { top: 1, side: 2, close: 3, lit: 4, stack: 5 };

/** Папка с настоящей лицензией школы. Фон прозрачный, кроме крупного плана. */
export default function LicenseFolder({
  angle,
  sizes,
  className,
}: {
  angle: FolderAngle;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={`/studio/license-folder-${FILES[angle]}.webp`}
      alt={`Образовательная лицензия ChinaChild № ${LICENSE_DETAILS.registrationNumber} в папке`}
      width={1600}
      height={1200}
      sizes={sizes}
      className={className}
      data-angle={angle}
    />
  );
}
