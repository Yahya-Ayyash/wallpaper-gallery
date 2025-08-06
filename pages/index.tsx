import { useState } from "react";
import Image from "next/image";
import fs from "fs";
import path from "path";

interface ImageData {
  src: string;
  alt: string;
}

export async function getStaticProps() {
  const imagesDir = path.join(process.cwd(), "public/images");
  const filenames = fs.readdirSync(imagesDir);

  const images: ImageData[] = filenames.map((name) => ({
    src: `/images/${name}`,
    alt: name,
  }));

  return {
    props: {
      images,
    },
  };
}

export default function Gallery({ images }: { images: ImageData[] }) {
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-3xl font-bold mb-8">Wallpaper Gallery</h1>

      {/* Masonry layout with Tailwind's column utilities */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="w-full cursor-pointer break-inside-avoid"
            onClick={() => setSelectedImage(img)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={800}
              height={600}
              layout="responsive"
              objectFit="cover"
              className="rounded-md shadow-md"
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1200}
              height={800}
              layout="responsive"
              objectFit="contain"
              className="rounded-lg shadow-lg"
            />
            <button
              className="absolute top-2 right-2 text-white text-2xl font-bold"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
