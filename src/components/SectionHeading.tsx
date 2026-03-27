interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl" data-reveal>
      <div className="mb-5 flex items-center gap-4">
        <span className="index-mark">{eyebrow}</span>
        <div className="section-rule" />
      </div>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy mt-5">{description}</p>
    </div>
  );
}
