import type { Product } from '../data/products'

// No image assets came with the brief, so the products are simple SVGs.
function Artwork({ art }: { art: Product['art'] }) {
  const body = '#ffffff'
  const edge = '#d7dbe6'
  const shade = '#eef0f6'
  const lens = '#23252e'
  const glass = '#3d4b63'
  const accent = '#4e2fd2'

  switch (art) {
    case 'cam':
      return (
        <g>
          <rect x="72" y="112" width="56" height="7" rx="3.5" fill={edge} />
          <rect x="66" y="30" width="68" height="84" rx="14" fill={body} stroke={edge} />
          <rect x="66" y="30" width="68" height="84" rx="14" fill="none" stroke={shade} />
          <circle cx="100" cy="64" r="19" fill={lens} />
          <circle cx="100" cy="64" r="11" fill={glass} />
          <circle cx="95" cy="58" r="3.5" fill="#9fb4d8" />
          <circle cx="100" cy="96" r="3" fill={accent} />
          <rect x="88" y="104" width="24" height="3" rx="1.5" fill={edge} />
        </g>
      )
    case 'pan':
      return (
        <g>
          <ellipse cx="100" cy="120" rx="34" ry="6" fill={edge} />
          <path d="M78 118v-14a22 12 0 0 1 44 0v14z" fill={body} stroke={edge} />
          <rect x="84" y="66" width="32" height="34" rx="6" fill={shade} stroke={edge} />
          <circle cx="100" cy="46" r="27" fill={body} stroke={edge} />
          <circle cx="100" cy="46" r="15" fill={lens} />
          <circle cx="100" cy="46" r="8" fill={glass} />
          <circle cx="95" cy="41" r="2.8" fill="#9fb4d8" />
          <circle cx="100" cy="83" r="2.6" fill={accent} />
        </g>
      )
    case 'floodlight':
      return (
        <g>
          <rect x="94" y="18" width="12" height="26" rx="3" fill={shade} stroke={edge} />
          <rect x="38" y="42" width="124" height="12" rx="6" fill={body} stroke={edge} />
          <rect x="34" y="54" width="44" height="34" rx="8" fill={body} stroke={edge} />
          <rect x="122" y="54" width="44" height="34" rx="8" fill={body} stroke={edge} />
          <rect x="41" y="61" width="30" height="20" rx="4" fill="#ffe9a8" />
          <rect x="129" y="61" width="30" height="20" rx="4" fill="#ffe9a8" />
          <rect x="82" y="54" width="36" height="46" rx="9" fill={body} stroke={edge} />
          <circle cx="100" cy="74" r="11" fill={lens} />
          <circle cx="100" cy="74" r="6" fill={glass} />
          <circle cx="96" cy="70" r="2" fill="#9fb4d8" />
          <rect x="90" y="100" width="20" height="14" rx="4" fill={shade} stroke={edge} />
        </g>
      )
    case 'doorbell':
      return (
        <g>
          <rect x="76" y="16" width="48" height="112" rx="14" fill={body} stroke={edge} />
          <rect x="84" y="26" width="32" height="44" rx="8" fill={lens} />
          <circle cx="100" cy="40" r="8" fill={glass} />
          <circle cx="97" cy="37" r="2.2" fill="#9fb4d8" />
          <circle cx="100" cy="60" r="4.5" fill="#565d70" />
          <circle cx="100" cy="94" r="13" fill="none" stroke={accent} strokeWidth="2.5" />
          <circle cx="100" cy="94" r="5" fill={shade} stroke={edge} />
          <rect x="90" y="116" width="20" height="3" rx="1.5" fill={edge} />
        </g>
      )
    case 'battery-cam':
      return (
        <g>
          <ellipse cx="100" cy="122" rx="36" ry="6" fill={edge} />
          <rect x="70" y="34" width="60" height="82" rx="16" fill={body} stroke={edge} />
          <rect x="70" y="34" width="60" height="26" rx="13" fill={shade} />
          <circle cx="100" cy="66" r="17" fill={lens} />
          <circle cx="100" cy="66" r="9.5" fill={glass} />
          <circle cx="95" cy="60" r="3" fill="#9fb4d8" />
          <rect x="86" y="94" width="28" height="5" rx="2.5" fill={edge} />
          <circle cx="100" cy="108" r="2.6" fill={accent} />
        </g>
      )
    case 'plan':
      return (
        <g>
          <path
            d="M62 102a20 20 0 0 1-3-39.7A30 30 0 0 1 117 52a24 24 0 0 1 21 23.4A18 18 0 0 1 130 102z"
            fill={body} stroke={edge} strokeWidth="2"
          />
          <path d="M100 58v34M86 78l14-14 14 14" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="70" y="112" width="60" height="5" rx="2.5" fill={edge} />
        </g>
      )
    case 'motion':
      return (
        <g>
          <ellipse cx="100" cy="120" rx="30" ry="5" fill={edge} />
          <rect x="74" y="34" width="52" height="82" rx="16" fill={body} stroke={edge} />
          <path d="M84 58a20 20 0 0 1 32 0l-4 26a14 14 0 0 1-24 0z" fill={shade} stroke={edge} />
          <circle cx="100" cy="70" r="5" fill={glass} />
          <circle cx="100" cy="102" r="2.6" fill={accent} />
          <path d="M52 52a34 34 0 0 0 0 34M148 52a34 34 0 0 1 0 34" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        </g>
      )
    case 'hub':
      return (
        <g>
          <ellipse cx="100" cy="118" rx="40" ry="6" fill={edge} />
          <rect x="62" y="52" width="76" height="62" rx="14" fill={body} stroke={edge} />
          <rect x="62" y="52" width="76" height="16" rx="8" fill={shade} />
          <path d="M84 92a22 22 0 0 1 32 0M90 100a13 13 0 0 1 20 0" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="100" cy="106" r="3" fill={accent} />
          <rect x="96" y="34" width="8" height="20" rx="4" fill={shade} stroke={edge} />
        </g>
      )
    case 'microsd':
      return (
        <g>
          <path d="M76 22h34l18 18v82a6 6 0 0 1-6 6H76a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill={lens} />
          <path d="M110 22v18h18" fill="#343845" />
          <rect x="80" y="52" width="40" height="52" rx="4" fill={body} />
          <text x="100" y="76" textAnchor="middle" fontSize="15" fontWeight="700" fill={accent}>256</text>
          <text x="100" y="92" textAnchor="middle" fontSize="9" fontWeight="600" fill="#6b7186">GB</text>
          <path d="M82 116v8M92 116v8M102 116v8M112 116v8" stroke="#c8a24a" strokeWidth="3" strokeLinecap="round" />
        </g>
      )
  }
}

export default function ProductArt({ art, size = 'md' }: { art: Product['art']; size?: 'sm' | 'md' }) {
  if (size === 'sm') {
    return (
      <div aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-line">
        <svg viewBox="30 0 140 140" className="h-11 w-11" role="presentation">
          <Artwork art={art} />
        </svg>
      </div>
    )
  }
  return (
    <div aria-hidden className="flex h-44 items-center justify-center rounded-lg bg-panel">
      <svg viewBox="0 0 200 140" className="h-40" role="presentation">
        <Artwork art={art} />
      </svg>
    </div>
  )
}
