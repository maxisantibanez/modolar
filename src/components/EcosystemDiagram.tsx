// Three courses of machined blocks, projected on the same isometric axes.
const tiles = Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)]).sort(
  ([a, b], [c, d]) => a + b - c - d
);

function Course({ y, glass = false, top = false }: { y: number; glass?: boolean; top?: boolean }) {
  return (
    <g transform={`translate(340 ${y})`}>
      <g className={top ? 'lid' : glass ? 'core' : 'base'}>
        {tiles.map(([i, j]) => {
          const center = i === 1 && j === 1;
          const edge = i === 2 || j === 2;
          return (
            <g key={`${i}-${j}`} transform={`translate(${(i - j) * 80} ${(i + j - 2) * 42})`}>
              <use href={glass ? '#glass' : '#metal'} />
              {top && center && (
                <image
                  href="/modolar.svg"
                  width="56"
                  height="51"
                  x="-28"
                  y="-25"
                  transform="matrix(1 .525 -1 .525 0 0)"
                />
              )}
              {top && i + j === 2 && !center && <use href="#studs" />}
              {edge && !glass && <use href="#vents" transform={i === 2 ? 'scale(-1 1)' : ''} />}
              {i === 2 && j === 1 && !glass && (
                <path d="m14 62 14-7.35" stroke="#008f80" strokeWidth="3" strokeLinecap="round" />
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
}

export function EcosystemDiagram() {
  return (
    <svg className="assembly" viewBox="0 0 680 600" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="top" x2=".85" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".52" stopColor="#f9fcfd" />
          <stop offset="1" stopColor="#e0e8eb" />
        </linearGradient>
        <linearGradient id="left">
          <stop stopColor="#c5d2d6" />
          <stop offset=".06" stopColor="#e1e9ec" />
          <stop offset=".6" stopColor="#f2f6f7" />
          <stop offset=".95" stopColor="#dce6e8" />
          <stop offset="1" stopColor="#fbffff" />
        </linearGradient>
        <linearGradient id="right" x2="1" y2=".25">
          <stop stopColor="#95aab2" />
          <stop offset=".1" stopColor="#b1c3c8" />
          <stop offset=".76" stopColor="#ccd8dc" />
          <stop offset="1" stopColor="#9aacb4" />
        </linearGradient>
        <linearGradient id="jade" x2=".8" y2="1">
          <stop stopColor="#007968" />
          <stop offset=".46" stopColor="#00af97" />
          <stop offset=".82" stopColor="#66efce" />
          <stop offset="1" stopColor="#a4ffe6" />
        </linearGradient>
        <linearGradient id="aqua" x2=".2" y2="1">
          <stop stopColor="#009984" />
          <stop offset=".48" stopColor="#3cddba" />
          <stop offset=".8" stopColor="#0dbca5" />
          <stop offset="1" stopColor="#008373" />
        </linearGradient>
        <linearGradient id="petrol" x2="1" y2=".35">
          <stop stopColor="#006a62" />
          <stop offset=".1" stopColor="#008776" />
          <stop offset=".48" stopColor="#009e89" />
          <stop offset=".96" stopColor="#00594f" />
          <stop offset="1" stopColor="#08aa92" />
        </linearGradient>
        <linearGradient id="shade" x2="0" y2="1">
          <stop stopColor="#002932" stopOpacity="0" />
          <stop offset=".8" stopColor="#002932" stopOpacity=".04" />
          <stop offset="1" stopColor="#003538" stopOpacity=".27" />
        </linearGradient>
        <filter id="soft" x="-50%" y="-60%" width="200%" height="230%">
          <feGaussianBlur stdDeviation="19" />
        </filter>
        <path
          id="face"
          d="M-73 -3 -6 -38Q0 -41 6 -38L73 -3Q79 0 73 3L6 38Q0 41 -6 38L-73 3Q-79 0 -73 -3Z"
        />
        <path
          id="side"
          d="M-76 0Q-76 1 -73 3L-6 38Q-3 39.5 0 39.5V98Q-3 98 -6 96.5L-73 61.5Q-76 60 -76 56Z"
        />
        <g id="metal">
          <use href="#side" fill="url(#left)" />
          <use href="#side" transform="scale(-1 1)" fill="url(#right)" />
          <use href="#side" fill="url(#shade)" />
          <use href="#side" transform="scale(-1 1)" fill="url(#shade)" />
          <path d="M-76 54 -5 91Q0 94 5 91L76 54" stroke="#536a76" opacity=".32" />
          <path d="M-76 55 -5 92Q0 95 5 92L76 55" stroke="white" opacity=".86" />
          <use href="#face" stroke="#b7c7ce" fill="url(#top)" strokeWidth="1" />
          <use href="#face" stroke="white" strokeWidth="1.5" transform="scale(.98 .97)" />
          <path d="M0 40V95" stroke="white" opacity=".9" />
        </g>
        <g id="glass">
          <use href="#face" fill="#006c63" transform="translate(0 58)" />
          <use href="#side" fill="url(#aqua)" fillOpacity=".91" />
          <use href="#side" transform="scale(-1 1)" fill="url(#petrol)" fillOpacity=".96" />
          <path d="M-72 6v50l70 36 74-38V7M-76 58l72 38h8l72-38" stroke="#9bffe9" opacity=".62" />
          <path d="M-66 9v47l17 9V18M-45 20v46l4 2V22M56 14v48l7-4V10" fill="#c2ffeb" opacity=".23" />
          <use href="#face" fill="url(#jade)" stroke="#006a67" />
          <use href="#face" transform="scale(.91)" stroke="#dbfff6" opacity=".8" />
          <path d="M-75 1 -5 38Q0 41 5 38L75 1M0 40V96" stroke="#b8fff0" strokeWidth="1.7" />
        </g>
        <g
          id="vents"
          stroke="#809398"
          strokeWidth="1.6"
          opacity=".75"
          transform="matrix(1 .525 0 1 -66 17)"
        >
          {[0, 4, 8, 12, 16].map((x) => (
            <path key={x} d={`M${x} 0v9`} />
          ))}
        </g>
        <g id="studs" fill="#bacbd0">
          {[-50, 50].map((x) => (
            <ellipse key={x} cx={x} rx="2.8" ry="1.6" />
          ))}
        </g>
        <g id="node">
          <circle r="9" stroke="#008170" strokeOpacity=".26" />
          <circle r="4.2" fill="#008170" />
        </g>
      </defs>
      <g stroke="#85aaa9" strokeWidth="1" opacity=".55" strokeDasharray="4 5">
        <path d="m24 193 316-166 320 168M24 411l316 166 320-168M103 76v390m474-390v390M340 8v108m0 411v61" />
        <path d="m62 358 278-146 278 146-278 146ZM103 141 40 108m537 33 63-33M103 448l-63 33m537-33 63 33" />
      </g>
      <g stroke="#087e73" strokeWidth="1.25" opacity=".68">
        <path d="M14 278h57l102-54m306-12 67-35h67l45-24M63 409l95-50h45m300-15 101 53h54M380 331v184l-103 54h-68" />
      </g>
      {[
        [14, 278],
        [63, 409],
        [658, 153],
        [658, 397],
        [209, 569],
      ].map(([x, y]) => (
        <use key={y} href="#node" x={x} y={y} />
      ))}
      <use
        href="#face"
        transform="translate(354 448) scale(2.96 3)"
        fill="#123e47"
        opacity=".24"
        filter="url(#soft)"
      />
      <Course y={396} />
      <path d="m132 380 207 111 210-111-207-101Z" fill="#005d58" filter="url(#soft)" opacity=".5" />
      <Course y={269} glass />
      <path d="m135 254 204 110 210-110-207-101Z" fill="#003a40" filter="url(#soft)" opacity=".43" />
      <Course y={142} top />
    </svg>
  );
}
