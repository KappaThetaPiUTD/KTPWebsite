"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

function FamilyCard({ family, onOpen, featured = false }) {
  return (
    <div className="w-full text-center">
      <button
        type="button"
        onClick={() => onOpen(family)}
        className={`group relative w-full mx-auto bg-gray-200 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${featured ? "aspect-[3/2]" : "aspect-[4/3]"}`}
        aria-label={`Open ${family.name} photo`}
      >
        <Image
          src={family.src}
          alt={family.name}
          fill
          sizes={
            featured
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 1024px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          quality={90}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>
      <div className="mt-3 text-lg font-medium">{family.name}</div>
      {family.head && (
        <p className="mt-1 text-sm text-gray-700 px-2">
          <span className="font-medium">Family Head:</span> {family.head}
        </p>
      )}
      {family.members?.length > 0 && (
        <p className="mt-1 text-sm text-gray-500 px-2 leading-relaxed">
          <span className="font-medium text-gray-700">Members:</span>{" "}
          {family.members.join(", ")}
        </p>
      )}
    </div>
  );
}

export default function FamiliesGallery({ families, featured = false }) {
  const [selectedFamily, setSelectedFamily] = useState(null);

  useEffect(() => {
    if (!selectedFamily) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedFamily(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedFamily]);

  return (
    <>
      <div className={`flex flex-wrap justify-center gap-8 mt-8 mb-20 max-w-6xl mx-auto${featured ? "" : " px-4"}`}>
        {families.map((family) => (
          <div
            key={family.name}
            className={
              featured
                ? "w-full max-w-5xl"
                : "w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
            }
          >
            <FamilyCard
              family={family}
              onOpen={setSelectedFamily}
              featured={featured}
            />
          </div>
        ))}
      </div>

      {selectedFamily && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 overflow-y-auto p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedFamily.name} photo`}
          onClick={() => setSelectedFamily(null)}
        >
          <div
            className="relative mx-auto my-4 sm:my-8 w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 text-white">
              <h2 className="text-lg sm:text-xl font-medium">{selectedFamily.name}</h2>
              <button
                type="button"
                onClick={() => setSelectedFamily(null)}
                className="rounded-md border border-white/30 px-3 py-1.5 text-sm hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close photo"
              >
                Close
              </button>
            </div>
            <div className="rounded-lg bg-black/20 p-2 sm:p-3">
              <Image
                src={selectedFamily.src}
                alt={selectedFamily.name}
                width={1600}
                height={1200}
                sizes="100vw"
                quality={95}
                className="mx-auto max-h-[80vh] w-auto max-w-full h-auto object-contain"
              />
            </div>
            {selectedFamily.head && (
              <p className="mt-3 text-sm sm:text-base text-white/90 text-center">
                <span className="font-medium text-white">Family Head:</span>{" "}
                {selectedFamily.head}
              </p>
            )}
            {selectedFamily.members?.length > 0 && (
              <p className="mt-2 text-sm sm:text-base text-white/80 text-center">
                <span className="font-medium text-white">Members:</span>{" "}
                {selectedFamily.members.join(", ")}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
