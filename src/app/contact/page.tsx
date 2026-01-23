"use client";

import { useEffect, useState } from "react";

interface Person {
  name: string;
  about: string;
}

export default function Contact() {
  const [people, setPeople] = useState<Person[]>([]);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data) => setPeople(data));
  }, []);

  if (people.length === 0)
    return (
      <div className="flex h-full items-center justify-center">
        <div className="size-12 animate-spin rounded-full border-4 border-white/10 border-t-white" />
      </div>
    );

  return (
    <div className="flex flex-col gap-12 h-full items-center justify-center">
      {people.map((item) => (
        <div className="pl-42 max-w-4xl" key={item.name}>
          <span className="font-black text-4xl">{item.name}</span>
          <p className="font-medium text-xl mt-2">{item.about}</p>
        </div>
      ))}
    </div>
  );
}
