"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navigation() {
  const pathname = usePathname();

  const paths = [
    { name: "About", path: "/" },
    { name: "Tours", path: "/tours" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="rounded-full border-2 border-white uppercase w-fit mx-auto px-8 text-xl h-12 flex items-center relative">
      <ul className="flex flex-row gap-6">
        {paths.map((item) => (
          <li key={item.name}>
            <Link
              href={item.path}
              className={cn(
                "transition-[font-weight] duration-300",
                isActive(item.path) && "font-black",
              )}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
