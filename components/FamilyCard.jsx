import Image from "next/image";

export default function FamilyCard({ family }) {
  return (
    <div className="w-full text-center">
      <div className="group relative w-full aspect-[4/3] mx-auto bg-gray-400 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <Image
          src={family.src}
          alt={family.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={90}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="mt-3 text-lg font-medium">{family.name}</div>
    </div>
  );
}
