import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#667085]">
        <li>
          <Link href="/" className="hover:text-[#101828] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#98A2B3]" />
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-[#101828] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[#101828]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
