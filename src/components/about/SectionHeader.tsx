interface SectionHeaderProps {
  label: string;
  headingLine1: string;
  headingLine2?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  labelTone?: 'blue' | 'orange';
}

export function SectionHeader({
  label,
  headingLine1,
  headingLine2,
  align = 'left',
  tone = 'light',
  labelTone = 'blue',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  const labelColor = isDark
    ? 'text-[#FC8E31]'
    : labelTone === 'orange'
      ? 'text-[#FC8E31]'
      : 'text-[#0E6DAA]';

  const headingColor = isDark ? 'text-white' : 'text-[#303838]';

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}>
      <div
        className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase sm:text-[13px] ${labelColor}`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${
            isDark || labelTone === 'orange' ? 'bg-[#FC8E31]' : 'bg-[#0E6DAA]'
          }`}
        />
        <span>{label}</span>
      </div>
      <h2
        className={`mt-4 font-heading text-[32px] leading-[1.14] font-extrabold tracking-[-0.02em] sm:text-[42px] lg:text-[50px] ${headingColor}`}
      >
        <span className="block">{headingLine1}</span>
        {headingLine2 && <span className="block">{headingLine2}</span>}
      </h2>
    </div>
  );
}
