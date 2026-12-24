interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Custom Royal Jasmine Hotel brand identity featuring a bespoke vector RJ
 * monogram framed with delicate champagne-gold architectural geometry and a
 * five-petal jasmine blossom crest.
 */
export function BrandMark({ tone = 'dark', compact = false }: BrandMarkProps) {
  const primaryText = tone === 'light' ? 'text-[#F9F7F2]' : 'text-[#182C23]';
  const secondaryText = tone === 'light' ? 'text-[#D6C092]' : 'text-[#876E3E]';
  const gold = tone === 'light' ? '#D6C092' : '#9B7F48';
  const monogramStroke = tone === 'light' ? '#F9F7F2' : '#182C23';

  const emblemWidth = compact ? 36 : 40;
  const emblemHeight = compact ? 40 : 44;

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      {/* Bespoke RJ Monogram & Jasmine Botanical Crest */}
      <svg
        width={emblemWidth}
        height={emblemHeight}
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer refined architectural arch shield */}
        <path
          d="M22 6.5L38 11.5V26.5C38 35.8 30.8 41.6 22 45C13.2 41.6 6 35.8 6 26.5V11.5L22 6.5Z"
          stroke={gold}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        {/* Inner delicate hairline frame */}
        <path
          d="M22 9.2L35.2 13.4V26.1C35.2 33.7 29.2 38.6 22 41.5C14.8 38.6 8.8 33.7 8.8 26.1V13.4L22 9.2Z"
          stroke={gold}
          strokeWidth="0.6"
          strokeOpacity="0.55"
          strokeLinejoin="round"
        />

        {/* Subtle crowned jasmine blossom at crest apex */}
        <g transform="translate(22, 5.2)">
          <path
            d="M0 -3.6C0.8 -2 0.9 -0.8 0 0.2C-0.9 -0.8 -0.8 -2 0 -3.6Z"
            fill={gold}
          />
          <path
            d="M3.4 -1C2.2 0.2 1.1 0.5 0.1 0C0.6 -1.1 1.8 -1.6 3.4 -1Z"
            fill={gold}
          />
          <path
            d="M-3.4 -1C-1.8 -1.6 -0.6 -1.1 -0.1 0C-1.1 0.5 -2.2 0.2 -3.4 -1Z"
            fill={gold}
          />
          <path
            d="M2.2 2.4C1 1.7 0.3 0.9 0.1 0C1.3 -0.2 2.1 0.8 2.2 2.4Z"
            fill={gold}
            opacity="0.82"
          />
          <path
            d="M-2.2 2.4C-2.1 0.8 -1.3 -0.2 -0.1 0C-0.3 0.9 -1 1.7 -2.2 2.4Z"
            fill={gold}
            opacity="0.82"
          />
        </g>

        {/* Fine botanical side leaves framing lower crest */}
        <path
          d="M11.8 32.8C13.6 33.3 14.9 34.4 15.6 36.2"
          stroke={gold}
          strokeWidth="0.75"
          strokeLinecap="round"
        />
        <path
          d="M32.2 32.8C30.4 33.3 29.1 34.4 28.4 36.2"
          stroke={gold}
          strokeWidth="0.75"
          strokeLinecap="round"
        />

        {/* Interlaced custom serif RJ monogram */}
        {/* Letter R */}
        <path
          d="M13.2 17.6H16.6"
          stroke={monogramStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M14.8 17.6V31.4"
          stroke={monogramStroke}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M13.2 31.4H16.5"
          stroke={monogramStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M14.8 17.8H19.4C22.2 17.8 23.6 19.3 23.6 21.5C23.6 23.7 22 25.1 19.2 25.1H14.8"
          stroke={monogramStroke}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.9 25.1C20.6 27.6 21.8 29.8 23.6 31.4"
          stroke={monogramStroke}
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Letter J interlaced in subtle champagne gold */}
        <path
          d="M25.2 17.6H30.2"
          stroke={gold}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M27.8 17.6V30.3C27.8 33.6 25.9 35.6 23.1 35.6C21.6 35.6 20.5 34.9 20.1 34"
          stroke={gold}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="20.1" cy="34" r="0.85" fill={gold} />
      </svg>

      {/* Stacked Luxury Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif ${
            compact ? 'text-[17.5px]' : 'text-[19px] sm:text-[20px]'
          } font-semibold tracking-[0.14em] uppercase ${primaryText}`}
        >
          Royal Jasmine
        </span>
        <span
          className={`mt-1.5 font-sans text-[9.5px] font-medium tracking-[0.26em] uppercase ${secondaryText}`}
        >
          Hotel <span aria-hidden="true" className="mx-1 opacity-70">•</span> Lahore
        </span>
      </span>
    </span>
  );
}
