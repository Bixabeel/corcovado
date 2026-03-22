interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div className={`max-w-4xl mb-12 md:mb-16 ${alignClasses[align]} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-forest-950 mb-4 text-balance">
        {title}
      </h2>
      {lead && (
        <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
          {lead}
        </p>
      )}
    </div>
  );
}
