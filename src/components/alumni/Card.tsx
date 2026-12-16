"use client";
import Image, { StaticImageData } from "next/image";

interface alumniCardProps {
  image: StaticImageData;
  name: string;
}

const Card = ({ image, name }: alumniCardProps) => {
  return (
    <div className="w-full">
      <div className="flex w-full flex-col overflow-hidden rounded-xl">
        <div className="relative aspect-[1/1]">
          <Image src={image} alt={name} fill={true} className="object-cover" />
        </div>
        <div className="z-20 flex flex-col items-center justify-center bg-ula-yellow-accent py-3 text-2xl font-bold shadow-[0_-20px_40px_rgba(255,200,0,.8)]">
          <p>{name}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
