import type {
  AuthorityItem,
} from "@/types/content.types";

interface AuthorityStripSectionProps {
  items: AuthorityItem[];
}

export function AuthorityStripSection({
  items,
}: AuthorityStripSectionProps) {
  return (
    <section
      className="
        border-y
        border-white/10
        bg-(--color-primary)
        py-6
        text-white
      "
    >
      <div
        className="
          mx-auto
          flex
          max-w-7xl
          flex-wrap
          items-center
          justify-center
          gap-4
          px-6
        "
      >
        {items.map((item) => (
          <div
            key={item.name}
            className="
              rounded-full
              border
              border-white/10
              bg-white/5
              px-5
              py-2
              text-sm
              backdrop-blur-md
            "
          >
            {item.name}
          </div>
        ))}
      </div>
    </section>
  );
}
