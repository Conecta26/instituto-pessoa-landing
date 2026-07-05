type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow ? (
        <p
          className={`mb-4 text-xs font-bold uppercase tracking-[0.24em] ${
            light ? "text-sky" : "text-navy-2"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-serif text-4xl font-semibold leading-[0.98] text-balance md:text-5xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-6 text-lg leading-8 ${light ? "text-white/76" : "text-graphite/76"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
