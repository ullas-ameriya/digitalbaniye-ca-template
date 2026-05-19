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
        py-8
        text-white
      "
    >
      <div
        className="
          mx-auto
          flex
          max-w-7xl
          flex-col
          items-center
          px-6
        "
      >
        <p
          className="
            mb-4
            text-center
            text-sm
            font-semibold
            uppercase
            tracking-[0.2em]
            text-(--color-accent)
          "
        >
          Credentials
        </p>

        <div
          className="
          mx-auto
          flex
          flex-wrap
          items-center
          justify-center
          gap-4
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
      </div>
    </section>
  );
}
