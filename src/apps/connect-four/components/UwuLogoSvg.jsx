export function UwuLogoSvg({ className = '' }) {
    return (
        <svg
            viewBox="0 0 132 108"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="uwu-shell-grad" x1="16" y1="20" x2="116" y2="98" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ff7eb6" />
                    <stop offset="52%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="uwu-face-grad" x1="26" y1="32" x2="106" y2="92" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2e154d" />
                    <stop offset="100%" stopColor="#1b163b" />
                </linearGradient>
                <radialGradient id="uwu-blush" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Plump Rounded Cat Ears */}
            <path
                d="M28 40 C22 18, 25 11, 48 28 Z"
                fill="url(#uwu-shell-grad)"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinejoin="round"
            />
            <path
                d="M31 35 C27 22, 29 18, 43 28 Z"
                fill="#fbcfe8"
            />

            <path
                d="M104 40 C110 18, 107 11, 84 28 Z"
                fill="url(#uwu-shell-grad)"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinejoin="round"
            />
            <path
                d="M101 35 C105 22, 103 18, 89 28 Z"
                fill="#fbcfe8"
            />

            {/* Cute Pastel Bow on Left Ear */}
            <path
                d="M25 22 C17 16, 15 27, 25 24 C16 28, 20 35, 27 26"
                fill="#ff6b9d"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <circle cx="26" cy="24" r="2.6" fill="#fbcfe8" />

            {/* Chubby Rounded Connect-Four Body */}
            <rect
                x="18"
                y="26"
                width="96"
                height="70"
                rx="24"
                fill="url(#uwu-shell-grad)"
                stroke="#ffffff"
                strokeWidth="2.8"
            />
            <rect
                x="24"
                y="32"
                width="84"
                height="58"
                rx="19"
                fill="url(#uwu-face-grad)"
            />

            {/* Top Corner Mini Connect-Four Discs */}
            <circle cx="38" cy="43" r="5.5" fill="#ff7eb6" opacity="0.9" />
            <circle cx="94" cy="43" r="5.5" fill="#38bdf8" opacity="0.9" />
            <circle cx="38" cy="80" r="5.5" fill="#38bdf8" opacity="0.9" />
            <circle cx="94" cy="80" r="5.5" fill="#ff7eb6" opacity="0.9" />

            {/* Big Glossy Anime Eyes */}
            {/* Left Eye */}
            <ellipse cx="50" cy="59" rx="6.8" ry="7.6" fill="#120924" />
            <ellipse cx="50" cy="59.5" rx="5.6" ry="6.4" fill="#c084fc" />
            <ellipse cx="50" cy="60.5" rx="4.2" ry="4.8" fill="#1e1038" />
            <circle cx="47.8" cy="56.5" r="2.4" fill="#ffffff" />
            <circle cx="52.2" cy="61.5" r="1.1" fill="#ffffff" />
            <path
                d="M42.5 55 Q46 51 54 53"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />

            {/* Right Eye */}
            <ellipse cx="82" cy="59" rx="6.8" ry="7.6" fill="#120924" />
            <ellipse cx="82" cy="59.5" rx="5.6" ry="6.4" fill="#38bdf8" />
            <ellipse cx="82" cy="60.5" rx="4.2" ry="4.8" fill="#1e1038" />
            <circle cx="79.8" cy="56.5" r="2.4" fill="#ffffff" />
            <circle cx="84.2" cy="61.5" r="1.1" fill="#ffffff" />
            <path
                d="M89.5 55 Q86 51 78 53"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />

            {/* Soft Rosy Cheek Blush */}
            <ellipse cx="38.5" cy="66.5" rx="6.5" ry="3.8" fill="url(#uwu-blush)" />
            <ellipse cx="93.5" cy="66.5" rx="6.5" ry="3.8" fill="url(#uwu-blush)" />

            {/* Tiny Cute Whiskers */}
            <path d="M13 58 L21 60 M13 65 L21 65" stroke="#fbcfe8" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M119 58 L111 60 M119 65 L111 65" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />

            {/* Happy UwU Cat Smile (ω) + Tiny Tongue */}
            <path
                d="M62.5 65.5 Q66 69.5 69.5 65.5"
                fill="#ff7eb6"
            />
            <path
                d="M58.5 63.5 Q62.2 68.5 66 64 Q69.8 68.5 73.5 63.5"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
            />

            {/* Floating Heart & Sparkles */}
            <path
                d="M66 14 C64 10.5, 59 11.5, 59 15.5 C59 19, 66 23, 66 23 C66 23, 73 19, 73 15.5 C73 11.5, 68 10.5, 66 14 Z"
                fill="#ff7eb6"
                stroke="#ffffff"
                strokeWidth="1.3"
            />
            <path
                d="M9 44 L11 49 L16 51 L11 53 L9 58 L7 53 L2 51 L7 49 Z"
                fill="#ff7eb6"
            />
            <path
                d="M123 41 L124.8 45.5 L129.5 47.2 L124.8 49 L123 53.5 L121.2 49 L116.5 47.2 L121.2 45.5 Z"
                fill="#38bdf8"
            />
        </svg>
    );
}