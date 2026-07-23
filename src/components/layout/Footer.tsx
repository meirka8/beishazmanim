interface FooterProps {
  announcements: string[];
}

export function Footer({ announcements }: FooterProps) {
  if (announcements.length === 0) return null;

  return (
    <footer className="flex h-16 shrink-0 items-center overflow-hidden border-t-2 border-primary bg-surface-container-highest">
      <div className="relative h-full w-full overflow-hidden">
        <div className="animate-marquee absolute inset-0 flex w-max items-center whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {announcements.map((text, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-8 text-[24px] font-bold text-tertiary">{text}</span>
                  <span className="text-[26px] text-primary-container">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
