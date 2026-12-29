export default function SharedRecordArt() {
  return (
    <svg
      className="art"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 480"
      role="img"
      aria-label="A spreadsheet, calendar and request form connected to one application"
    >
      <defs>
        <pattern
          id="shared-record-dots"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.15" fill="var(--art-dot)" />
        </pattern>
        <pattern
          id="shared-record-grid"
          width="34"
          height="19"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M34 0H0V19"
            stroke="var(--art-grid)"
            fill="none"
            strokeWidth="1.7"
          />
        </pattern>
      </defs>
      <rect
        x="12"
        y="15"
        width="525"
        height="435"
        fill="url(#shared-record-dots)"
      />
      <g
        stroke="var(--art-stroke)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="var(--art-card)"
      >
        <g stroke="var(--blue)" strokeWidth="3" fill="none">
          <path d="M129 125V295Q129 329 165 329H270M393 155V357Q393 405 338 405H226Q199 405 199 375V137M446 214V323Q446 365 410 365H276" />
        </g>
        <g transform="translate(48 98) skewY(-18)">
          <rect
            x="7"
            y="9"
            width="138"
            height="116"
            fill="var(--art-shadow)"
            stroke="none"
          />
          <rect width="138" height="116" />
          <path d="M0 0H138V22H0Z" fill="var(--art-tint)" />
          <rect
            x="1"
            y="23"
            width="136"
            height="92"
            fill="url(#shared-record-grid)"
          />
          <path d="M34 57h34v19H34z" fill="var(--blue-solid)" />
          <path d="M9 11H53" />
          <circle cx="125" cy="11" r="3" fill="var(--art-stroke)" />
        </g>
        <g transform="translate(266 22) skewY(17)">
          <rect
            x="7"
            y="8"
            width="145"
            height="111"
            rx="6"
            fill="var(--art-shadow)"
            stroke="none"
          />
          <rect width="145" height="111" rx="6" />
          <path
            fill="var(--blue-solid)"
            d="M0 27V6Q0 0 6 0H139Q145 0 145 6V27Z"
          />
          <path d="M23 -8v22M121 -8v22" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M17 44h17m13 0h17m13 0h17m13 0h17M17 67h17m13 0h17m43 0h17M17 90h17m13 0h17m13 0h17m13 0h17"
            strokeWidth="5"
          />
          <circle cx="85" cy="67" r="11" fill="var(--blue-solid)" />
        </g>
        <g transform="translate(393 180) skewY(-18)">
          <path
            d="M8 8h82l24 24v115H8Z"
            fill="var(--art-shadow)"
            stroke="none"
          />
          <path d="M0 0h82l24 24v115H0Z" />
          <path d="M82 0v24h24M15 23h43M15 36h51M42 65h47M42 92h47M42 119h47" />
          <path
            d="M14 56h17v17H14zM14 83h17v17H14zM14 110h17v17H14z"
            fill="var(--art-tint)"
          />
          <path
            d="M16 61l7 7 13-18M16 87l7 7 13-18"
            fill="none"
            stroke="var(--blue)"
            strokeWidth="4"
          />
        </g>
        <g transform="translate(155 235) skewY(-16)">
          <rect
            x="12"
            y="13"
            width="213"
            height="166"
            rx="10"
            fill="var(--art-shadow)"
            stroke="none"
          />
          <rect width="213" height="166" rx="10" fill="var(--blue-solid)" />
          <path d="M0 29H213" />
          <g fill="#fff" stroke="none">
            <circle cx="15" cy="15" r="3.2" />
            <circle cx="26" cy="15" r="3.2" />
            <circle cx="37" cy="15" r="3.2" />
          </g>
          <path
            d="M18 52h41M18 64h29M18 76h36M18 88h28"
            stroke="white"
            strokeWidth="3"
          />
          <rect x="78" y="45" width="117" height="103" rx="6" />
          <circle cx="137" cy="96" r="32" fill="var(--blue-solid)" />
          <path
            d="M120 96l11 12 22-25"
            stroke="#fff"
            strokeWidth="7"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}
