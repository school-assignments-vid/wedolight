"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Background({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const paths = [
    { src: "/front-empty.png", path: "/" },
    { src: "/background-tours.png", path: "/tours" },
    { src: "/contact.png", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <div className="w-screen h-screen relative">
      {paths.map((item) => (
        <Image
          key={item.path}
          src={item.src}
          alt={item.path}
          preload
          fill
          className={cn(
            isActive(item.path) ? "opacity-100" : "opacity-0",
            "object-cover transition-opacity duration-1000 ease-in-out",
          )}
        />
      ))}
      <div className="absolute w-screen h-screen">
        <div className="container mx-auto py-12 h-full flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}
