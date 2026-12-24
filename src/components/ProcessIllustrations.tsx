import React from "react";

interface IllustrationProps {
  className?: string;
}

export function BotanicalBranch({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M36 250 C68 188, 114 118, 174 34"
        stroke="#8DA589"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M62 204 C28 190, 14 160, 20 132 C48 144, 66 174, 62 204 Z"
        fill="#A7B9A0"
        fillOpacity="0.45"
      />
      <path
        d="M84 172 C118 164, 152 170, 174 188 C144 202, 110 198, 84 172 Z"
        fill="#8DA589"
        fillOpacity="0.38"
      />
      <path
        d="M106 132 C76 112, 66 80, 74 52 C102 68, 114 102, 106 132 Z"
        fill="#A7B9A0"
        fillOpacity="0.42"
      />
      <path
        d="M128 102 C160 88, 192 92, 212 106 C184 126, 154 124, 128 102 Z"
        fill="#8DA589"
        fillOpacity="0.35"
      />
      <path
        d="M150 66 C132 42, 134 18, 148 6 C164 20, 166 44, 150 66 Z"
        fill="#A7B9A0"
        fillOpacity="0.42"
      />
      <path
        d="M168 42 C188 30, 206 32, 216 40 C200 54, 182 56, 168 42 Z"
        fill="#8DA589"
        fillOpacity="0.34"
      />
    </svg>
  );
}

export function DiscoverIllustration({ className = "w-full h-auto" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 155" fill="none" className={className} aria-hidden="true">
      {/* Soft backdrop wash */}
      <ellipse cx="110" cy="84" rx="80" ry="52" fill="#EEF1E8" />

      {/* Sparkles */}
      <path d="M180 42 L182 47 L187 49 L182 51 L180 56 L178 51 L173 49 L178 47 Z" fill="#D6B061" />
      <circle cx="48" cy="40" r="2.5" fill="#D6B061" />
      <circle cx="170" cy="126" r="2" fill="#8DA589" />

      {/* Botanical leaves */}
      <path d="M52 104 C28 96, 18 76, 22 58 C38 66, 50 84, 52 104 Z" fill="#8DA589" stroke="#1D3525" strokeWidth="1.4" />
      <path d="M52 104 C40 84, 34 72, 26 62" stroke="#1D3525" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M158 98 C178 88, 188 68, 186 52 C170 60, 160 78, 158 98 Z" fill="#A9BFA3" stroke="#1D3525" strokeWidth="1.4" />
      <path d="M158 98 C168 80, 174 68, 182 56" stroke="#1D3525" strokeWidth="1.1" strokeLinecap="round" />

      {/* Pie chart */}
      <circle cx="66" cy="48" r="15" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.5" />
      <path d="M66 48 L66 33 A15 15 0 0 1 80 53 Z" fill="#8DA589" stroke="#1D3525" strokeWidth="1.4" />
      <path d="M66 48 L80 53 A15 15 0 0 1 60 61.5 Z" fill="#D6B061" stroke="#1D3525" strokeWidth="1.4" />

      {/* Analytics report document */}
      <rect x="78" y="34" width="68" height="86" rx="6" fill="#FFFFFF" stroke="#1D3525" strokeWidth="1.6" />
      <rect x="88" y="46" width="24" height="4" rx="2" fill="#8DA589" />
      <rect x="88" y="55" width="44" height="3" rx="1.5" fill="#DCE5DA" />
      <rect x="88" y="62" width="36" height="3" rx="1.5" fill="#DCE5DA" />
      {/* Mini line graph */}
      <path d="M88 106 L101 94 L112 100 L125 84 L136 88" stroke="#3D5B45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="101" cy="94" r="2.2" fill="#D6B061" stroke="#1D3525" strokeWidth="1" />
      <circle cx="125" cy="84" r="2.2" fill="#8DA589" stroke="#1D3525" strokeWidth="1" />

      {/* Top-right bar chart card */}
      <rect x="116" y="42" width="52" height="38" rx="5" fill="#FFFFFF" stroke="#1D3525" strokeWidth="1.5" />
      <rect x="125" y="62" width="6" height="11" rx="1.5" fill="#8DA589" stroke="#1D3525" strokeWidth="1.2" />
      <rect x="135" y="55" width="6" height="18" rx="1.5" fill="#D6B061" stroke="#1D3525" strokeWidth="1.2" />
      <rect x="145" y="58" width="6" height="15" rx="1.5" fill="#DCE5DA" stroke="#1D3525" strokeWidth="1.2" />
      <rect x="155" y="50" width="6" height="23" rx="1.5" fill="#1B3826" stroke="#1D3525" strokeWidth="1.2" />

      {/* Magnifying glass */}
      <line x1="78" y1="100" x2="52" y2="128" stroke="#1D3525" strokeWidth="9" strokeLinecap="round" />
      <line x1="78" y1="100" x2="52" y2="128" stroke="#3D5B45" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="94" cy="84" r="22" fill="#E8F0E8" fillOpacity="0.88" stroke="#1D3525" strokeWidth="1.8" />
      <circle cx="94" cy="84" r="17.5" fill="#FFFFFF" fillOpacity="0.55" stroke="#8DA589" strokeWidth="1.5" />
      <path d="M84 78 A12 12 0 0 1 97 71" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

      {/* Compass */}
      <circle cx="152" cy="112" r="20" fill="#D6B061" stroke="#1D3525" strokeWidth="1.6" />
      <circle cx="152" cy="112" r="15.5" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.3" />
      <path d="M152 100 L156 112 L152 110 L148 112 Z" fill="#1B3826" />
      <path d="M152 124 L156 112 L152 114 L148 112 Z" fill="#8DA589" />
      <circle cx="152" cy="112" r="2" fill="#1D3525" />
    </svg>
  );
}

export function DesignIllustration({ className = "w-full h-auto" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 155" fill="none" className={className} aria-hidden="true">
      {/* Soft backdrop wash */}
      <ellipse cx="110" cy="84" rx="82" ry="52" fill="#EEF1E8" />

      {/* Sparkles */}
      <path d="M174 114 L176 119 L181 121 L176 123 L174 128 L172 123 L167 121 L172 119 Z" fill="#D6B061" />
      <circle cx="62" cy="36" r="2.5" fill="#D6B061" />

      {/* Color swatch fan */}
      <g transform="translate(148 36) rotate(12)">
        <rect x="0" y="0" width="16" height="44" rx="3" fill="#1B3826" stroke="#1D3525" strokeWidth="1.3" />
      </g>
      <g transform="translate(154 38) rotate(32)">
        <rect x="0" y="0" width="16" height="44" rx="3" fill="#8DA589" stroke="#1D3525" strokeWidth="1.3" />
      </g>
      <g transform="translate(158 43) rotate(52)">
        <rect x="0" y="0" width="16" height="44" rx="3" fill="#D6B061" stroke="#1D3525" strokeWidth="1.3" />
      </g>
      <g transform="translate(160 49) rotate(72)">
        <rect x="0" y="0" width="16" height="44" rx="3" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.3" />
      </g>

      {/* Main browser wireframe */}
      <rect x="54" y="42" width="104" height="72" rx="6" fill="#FFFFFF" stroke="#1D3525" strokeWidth="1.6" />
      <path d="M54 55 H158" stroke="#1D3525" strokeWidth="1.4" />
      <path d="M60 42 H152 A6 6 0 0 1 158 48 V55 H54 V48 A6 6 0 0 1 60 42 Z" fill="#3D5B45" stroke="#1D3525" strokeWidth="1.4" />
      <circle cx="63" cy="48.5" r="2" fill="#D6B061" />
      <circle cx="70" cy="48.5" r="2" fill="#F4EFE2" />
      <circle cx="77" cy="48.5" r="2" fill="#8DA589" />

      {/* Wireframe inner layout */}
      <rect x="64" y="63" width="38" height="24" rx="3" fill="#EEF1E8" stroke="#8DA589" strokeWidth="1.2" />
      <line x1="64" y1="63" x2="102" y2="87" stroke="#8DA589" strokeWidth="1" />
      <line x1="102" y1="63" x2="64" y2="87" stroke="#8DA589" strokeWidth="1" />
      <rect x="110" y="64" width="36" height="4" rx="2" fill="#8DA589" />
      <rect x="110" y="72" width="28" height="3" rx="1.5" fill="#DCE5DA" />
      <rect x="110" y="79" width="22" height="7" rx="3" fill="#D6B061" stroke="#1D3525" strokeWidth="1.1" />
      <rect x="64" y="95" width="26" height="11" rx="2.5" fill="#F4EFE2" stroke="#8DA589" strokeWidth="1" />
      <rect x="96" y="95" width="26" height="11" rx="2.5" fill="#DCE5DA" stroke="#8DA589" strokeWidth="1" />

      {/* Fountain pen nib tool */}
      <g transform="translate(30 62) rotate(-32)">
        <path d="M12 0 L22 18 L17 30 H7 L2 18 Z" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="12" y1="0" x2="12" y2="15" stroke="#1D3525" strokeWidth="1.3" />
        <circle cx="12" cy="17" r="2.2" fill="#1D3525" />
        <rect x="5" y="30" width="14" height="5" rx="1.5" fill="#1B3826" stroke="#1D3525" strokeWidth="1.3" />
      </g>

      {/* Mobile wireframe */}
      <rect x="44" y="88" width="28" height="46" rx="5" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.6" />
      <rect x="49" y="96" width="18" height="14" rx="2" fill="#8DA589" fillOpacity="0.6" stroke="#1D3525" strokeWidth="1" />
      <rect x="49" y="114" width="18" height="3" rx="1.5" fill="#3D5B45" />
      <rect x="49" y="120" width="12" height="3" rx="1.5" fill="#8DA589" />
      <circle cx="58" cy="129" r="1.5" fill="#1D3525" />

      {/* Mini floating UI card */}
      <rect x="122" y="88" width="52" height="38" rx="5" fill="#FFFFFF" stroke="#1D3525" strokeWidth="1.5" />
      <rect x="129" y="96" width="12" height="8" rx="2" fill="#D6B061" stroke="#1D3525" strokeWidth="1" />
      <rect x="145" y="98" width="21" height="3" rx="1.5" fill="#8DA589" />
      <rect x="129" y="109" width="12" height="8" rx="2" fill="#8DA589" stroke="#1D3525" strokeWidth="1" />
      <rect x="145" y="111" width="18" height="3" rx="1.5" fill="#DCE5DA" />
    </svg>
  );
}

export function DevelopIllustration({ className = "w-full h-auto" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 155" fill="none" className={className} aria-hidden="true">
      {/* Soft backdrop wash */}
      <ellipse cx="110" cy="84" rx="82" ry="52" fill="#EEF1E8" />

      {/* Sparkles */}
      <path d="M168 38 L170 42 L174 44 L170 46 L168 50 L166 46 L162 44 L166 42 Z" fill="#D6B061" />
      <circle cx="48" cy="70" r="2.2" fill="#D6B061" />

      {/* Code tag */}
      <text
        x="48"
        y="52"
        fill="#3D5B45"
        fontFamily="monospace"
        fontSize="16"
        fontWeight="700"
      >
        &lt;/&gt;
      </text>

      {/* Large gear */}
      <g transform="translate(154 66)">
        <circle cx="0" cy="0" r="19" fill="#8DA589" stroke="#1D3525" strokeWidth="1.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <rect
            key={angle}
            x="-4"
            y="-23"
            width="8"
            height="7"
            rx="1.5"
            fill="#8DA589"
            stroke="#1D3525"
            strokeWidth="1.3"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="15" fill="#8DA589" />
        <circle cx="0" cy="0" r="7.5" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.4" />
      </g>

      {/* Small gold gear */}
      <g transform="translate(178 96)">
        <circle cx="0" cy="0" r="10" fill="#D6B061" stroke="#1D3525" strokeWidth="1.4" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <rect
            key={angle}
            x="-2.5"
            y="-13"
            width="5"
            height="5"
            rx="1"
            fill="#D6B061"
            stroke="#1D3525"
            strokeWidth="1.1"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#D6B061" />
        <circle cx="0" cy="0" r="3.8" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.2" />
      </g>

      {/* Leaf accent left */}
      <path d="M58 106 C38 96, 30 78, 34 62 C48 70, 56 88, 58 106 Z" fill="#A9BFA3" stroke="#1D3525" strokeWidth="1.3" />

      {/* Desktop monitor */}
      <rect x="64" y="54" width="90" height="60" rx="6" fill="#DCE5DA" stroke="#1D3525" strokeWidth="1.6" />
      <rect x="69" y="59" width="80" height="44" rx="3" fill="#1B3826" stroke="#1D3525" strokeWidth="1.2" />
      {/* Monitor stand */}
      <path d="M100 114 H118 L122 125 H96 Z" fill="#8DA589" stroke="#1D3525" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="88" y="125" width="42" height="5" rx="2.5" fill="#1B3826" stroke="#1D3525" strokeWidth="1.3" />

      {/* Code lines on screen */}
      <rect x="76" y="66" width="18" height="3" rx="1.5" fill="#D6B061" />
      <rect x="98" y="66" width="24" height="3" rx="1.5" fill="#8DA589" />
      <rect x="82" y="74" width="32" height="3" rx="1.5" fill="#F4EFE2" fillOpacity="0.85" />
      <rect x="118" y="74" width="14" height="3" rx="1.5" fill="#D6B061" />
      <rect x="82" y="82" width="20" height="3" rx="1.5" fill="#8DA589" />
      <rect x="106" y="82" width="28" height="3" rx="1.5" fill="#F4EFE2" fillOpacity="0.6" />
      <rect x="76" y="90" width="26" height="3" rx="1.5" fill="#D6B061" fillOpacity="0.85" />
      <rect x="106" y="90" width="18" height="3" rx="1.5" fill="#8DA589" />

      {/* Mini browser card left */}
      <rect x="38" y="94" width="48" height="36" rx="4" fill="#FFFFFF" stroke="#1D3525" strokeWidth="1.5" />
      <rect x="38" y="94" width="48" height="10" rx="4" fill="#8DA589" stroke="#1D3525" strokeWidth="1.3" />
      <circle cx="44" cy="99" r="1.5" fill="#F4EFE2" />
      <circle cx="49" cy="99" r="1.5" fill="#D6B061" />
      <rect x="44" y="110" width="16" height="12" rx="2" fill="#D6B061" fillOpacity="0.7" />
      <rect x="64" y="110" width="16" height="3" rx="1.5" fill="#DCE5DA" />
      <rect x="64" y="116" width="12" height="3" rx="1.5" fill="#8DA589" />

      {/* Smartphone right */}
      <rect x="138" y="88" width="32" height="46" rx="5" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.6" />
      <rect x="142" y="94" width="24" height="30" rx="2" fill="#1B3826" />
      <rect x="146" y="100" width="12" height="2.5" rx="1.2" fill="#D6B061" />
      <rect x="146" y="106" width="16" height="2.5" rx="1.2" fill="#F4EFE2" fillOpacity="0.8" />
      <rect x="146" y="112" width="10" height="2.5" rx="1.2" fill="#8DA589" />
      <circle cx="154" cy="129" r="1.5" fill="#1D3525" />
    </svg>
  );
}

export function DeliverIllustration({ className = "w-full h-auto" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 155" fill="none" className={className} aria-hidden="true">
      {/* Soft backdrop wash */}
      <ellipse cx="110" cy="84" rx="82" ry="52" fill="#EEF1E8" />

      {/* Sparkles */}
      <path d="M126 30 L128 35 L133 37 L128 39 L126 44 L124 39 L119 37 L124 35 Z" fill="#D6B061" />
      <path d="M170 76 L172 80 L176 82 L172 84 L170 88 L168 84 L164 82 L168 80 Z" fill="#D6B061" />
      <circle cx="80" cy="40" r="2.2" fill="#8DA589" />

      {/* Check badge top-left */}
      <circle cx="58" cy="56" r="17" fill="#5F7E62" stroke="#1D3525" strokeWidth="1.6" />
      <circle cx="58" cy="56" r="13" fill="#46684E" stroke="#DCE5DA" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M51 56 L56 61 L66 51" stroke="#F4EFE2" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Gold award seal top-right */}
      <path d="M150 66 L146 84 L154 79 L160 85 L158 66" fill="#5F7E62" stroke="#1D3525" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M160 66 L166 84 L172 79 L176 84 L170 66" fill="#8DA589" stroke="#1D3525" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="160" cy="54" r="15" fill="#D6B061" stroke="#1D3525" strokeWidth="1.6" />
      <circle cx="160" cy="54" r="10.5" fill="#F4EFE2" stroke="#1D3525" strokeWidth="1.2" />
      <path d="M155 54 L158.5 57.5 L165.5 50.5" stroke="#1D3525" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Globe bottom-right */}
      <circle cx="144" cy="112" r="22" fill="#A9BFA3" stroke="#1D3525" strokeWidth="1.6" />
      <ellipse cx="144" cy="112" rx="10" ry="22" stroke="#1D3525" strokeWidth="1.1" strokeOpacity="0.65" />
      <line x1="122" y1="112" x2="166" y2="112" stroke="#1D3525" strokeWidth="1.1" strokeOpacity="0.65" />
      <path d="M126 101 Q144 106 162 101" stroke="#1D3525" strokeWidth="1" strokeOpacity="0.55" />
      <path d="M126 123 Q144 118 162 123" stroke="#1D3525" strokeWidth="1" strokeOpacity="0.55" />

      {/* Launch smoke clouds */}
      <path
        d="M42 134 C42 124, 52 118, 60 122 C63 112, 78 110, 84 119 C92 115, 102 122, 100 134 Z"
        fill="#FFFFFF"
        stroke="#8DA589"
        strokeWidth="1.3"
      />

      {/* Rocket flame */}
      <path
        d="M84 98 C72 108, 68 118, 68 122 C74 122, 82 116, 92 106 Z"
        fill="#D6B061"
        stroke="#1D3525"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M85 101 C78 108, 75 114, 75 116 C79 116, 84 112, 89 105 Z"
        fill="#F4EFE2"
      />

      {/* Rocket body tilted */}
      <g transform="translate(104 78) rotate(38)">
        {/* Left & right fins */}
        <path d="M-12 10 L-24 24 L-12 22 Z" fill="#3D5B45" stroke="#1D3525" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 10 L24 24 L12 22 Z" fill="#3D5B45" stroke="#1D3525" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Nozzle */}
        <path d="M-8 24 H8 L10 30 H-10 Z" fill="#1B3826" stroke="#1D3525" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Main fuselage */}
        <path
          d="M0 -36 C12 -22, 15 -2, 13 24 H-13 C-15 -2, -12 -22, 0 -36 Z"
          fill="#FFFFFF"
          stroke="#1D3525"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Nose cone */}
        <path
          d="M0 -36 C6 -29, 9.5 -20, 11 -13 H-11 C-9.5 -20, -6 -29, 0 -36 Z"
          fill="#1B3826"
          stroke="#1D3525"
          strokeWidth="1.4"
        />
        {/* Porthole */}
        <circle cx="0" cy="-1" r="6.5" fill="#8DA589" stroke="#1D3525" strokeWidth="1.5" />
        <circle cx="-1.5" cy="-2.5" r="2" fill="#FFFFFF" fillOpacity="0.8" />
        {/* Center fin */}
        <path d="M0 10 L0 26" stroke="#D6B061" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ProcessConnector({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 92 140"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Origin dot */}
      <circle cx="6" cy="18" r="4" fill="#C9A66B" />
      {/* S-curve dashed golden connector */}
      <path
        d="M10 18 C48 22, 40 94, 48 112 C56 126, 62 24, 80 18"
        stroke="#C9A66B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      {/* Delicate sage leaf sprig on curve */}
      <path
        d="M44 68 C35 61, 34 52, 39 46 C46 52, 48 60, 44 68 Z"
        fill="#8DA589"
        fillOpacity="0.75"
      />
      <path
        d="M47 72 C53 66, 56 58, 53 51 C48 56, 46 64, 47 72 Z"
        fill="#A9BFA3"
        fillOpacity="0.8"
      />
      {/* Arrowhead */}
      <path
        d="M74 12 L84 18 L74 24 Z"
        fill="#C9A66B"
      />
    </svg>
  );
}
