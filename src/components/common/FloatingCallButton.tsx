import {
  Phone,
} from "lucide-react";

interface FloatingCallButtonProps {
  phone: string;
}

export function FloatingCallButton({
  phone,
}: FloatingCallButtonProps) {
  return (
    <a
      href={`tel:${phone}`}
      className="
        fixed
        bottom-24
        right-6
        z-50
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-(--color-primary)
        text-white
        shadow-2xl
      "
    >
      <Phone size={24} />
    </a>
  );
}