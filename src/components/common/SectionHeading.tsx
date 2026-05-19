interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`
        mb-12
        ${align === "center" ? "text-center" : "text-left"}
      `}
    >
      {eyebrow && (
        <p
          className="
            mb-3
            text-sm
            font-semibold
            uppercase
            tracking-[0.2em]
            text-(--color-accent)
          "
        >
          {eyebrow}
        </p>
      )}

      <h2
        className="
          font-(--font-heading)
          text-4xl
          font-bold
          leading-tight
          text-(--color-primary)
          md:text-5xl
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className={`
            mt-5
            max-w-3xl
            text-lg
            leading-8
            text-(--color-muted)
            ${
              align === "center"
                ? "mx-auto"
                : ""
            }
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
