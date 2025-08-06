import Image from "next/image";

interface ModalProps {
  imageSrc: string;
  onClose: () => void;
}

export default function Modal({ imageSrc, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="relative max-w-3xl w-full mx-4">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-3xl font-bold"
        >
          &times;
        </button>
        <Image
          src={imageSrc}
          alt="Preview"
          layout="responsive"
          width={800}
          height={600}
          objectFit="contain"
          className="rounded-lg"
        />
      </div>
    </div>
  );
}
