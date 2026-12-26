import Link from "next/link";

export type LinkRow = {
  href: string;
  label: string;
  title: string;
  body: React.ReactNode;
};

/** Large plain rows, the same presentation as the vacancy list on /careers. */
export default function LinkRows({ rows }: { rows: readonly LinkRow[] }) {
  return (
    <div className="grid gap-2">
      {rows.map((row) => (
        <Link
          key={row.href}
          href={row.href}
          className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-[20px] py-5 transition-[background-color,padding] duration-200 hover:bg-[var(--surface-neutral)] hover:px-5 motion-reduce:transition-none lg:grid-cols-[minmax(120px,0.22fr)_minmax(0,0.7fr)_minmax(0,1fr)_auto] lg:gap-x-8 lg:py-7"
        >
          <span className="col-span-2 text-sm text-[#6b6b6b] lg:col-span-1">{row.label}</span>
          <h3 className="text-[1.5rem] font-medium leading-[1.1] tracking-[-0.03em] text-[#1b1b1b] lg:text-[2rem]">
            {row.title}
          </h3>
          <span
            aria-hidden
            className="grid h-11 w-11 place-items-center rounded-[14px] bg-[var(--surface-neutral)] text-xl text-[#1b1b1b] lg:order-last"
          >
            ↗
          </span>
          <div className="col-span-2 text-base leading-[1.6] text-[#4b4b4b] lg:col-span-1">
            {row.body}
          </div>
        </Link>
      ))}
    </div>
  );
}
