import {
  MessageCircle,
} from "lucide-react";

interface FloatingWhatsAppProps {
  phone: string;
  message?: string;
}

export function FloatingWhatsApp({
  phone,
  message = "Hello",
}: FloatingWhatsAppProps) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-green-500
        text-white
        shadow-2xl
      "
    >
      <MessageCircle size={28} />
    </a>
  );
}