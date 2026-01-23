"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

interface TourItem {
  name: string;
  src: string;
  description: string;
}

interface ToursData {
  items: TourItem[];
}

export default function Tours() {
  const [data, setData] = useState<ToursData | null>(null);
  const [selectedItem, setSelectedItem] = useState<TourItem | null>(null);

  useEffect(() => {
    fetch("/api/tours")
      .then((res) => res.json())
      .then((data: ToursData) => {
        setData(data);
        if (data.items.length > 0) {
          setSelectedItem(data.items[0]);
        }
      });
  }, []);

  if (!data || !selectedItem)
    return (
      <div className="flex h-full items-center justify-center">
        <div className="size-12 animate-spin rounded-full border-4 border-white/10 border-t-white" />
      </div>
    );

  return (
    <div className="flex flex-col h-full items-center justify-center">
      <div className="flex flex-row gap-24">
        {data.items.map((item) => {
          const isSelected = selectedItem.name === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setSelectedItem(item)}
              className="text-center group flex flex-col items-center outline-none"
            >
              <span
                className={cn(
                  "text-3xl transition-all duration-300",
                  isSelected
                    ? "font-black text-white"
                    : "font-normal text-white/60 group-hover:text-white",
                )}
              >
                {item.name}
              </span>
              <div
                className={cn(
                  "relative aspect-square size-64 mt-4 transition-transform duration-500",
                  isSelected ? "scale-110" : "scale-100 group-hover:scale-105",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  className="object-contain"
                />
              </div>
            </button>
          );
        })}
      </div>
      <div className="max-w-4xl pr-42 text-xl font-medium min-h-25 mt-12 transition-opacity duration-300 key={selectedItem.name} animate-in fade-in slide-in-from-bottom-2">
        {selectedItem.description}
      </div>
    </div>
  );
}
