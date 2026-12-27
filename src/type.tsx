import { interpolate } from "remotion";
export const track = (f: number, x: number[], y: number[]) =>
  interpolate(f, x, y, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const marks = [
  "M2 2H22V22H2Z",
  "M12 1L23 21H1Z",
  "M15 15L22 22 M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10",
  "M2 7V3H22V7M12 3V21M8 21H16",
  "M12 1V23M1 12H23M9 4L12 1L15 4M9 20L12 23L15 20M4 9L1 12L4 15M20 9L23 12L20 15",
  "M3 2V23L10 16L22 14Z",
  "M1 22L6 9L14 5L20 11L16 19ZM12 3L16 0L24 8L21 11Z",
  "M10 3A9 9 0 1 1 3 10M7 0L11 3L7 6",
  "M3 3H21V21H3ZM1 1H5V5H1ZM19 19H23V23H19ZM1 19H5V23H1ZM19 1H23V5H19Z",
  "M2 22Q2 13 8 16L20 2L22 4L10 17Q10 22 2 22",
  "M2 12L12 2L22 12L12 22ZM12 2V22",
  "M2 22L11 13L6 9L14 8L17 2L23 8L17 11L16 19L12 15Z",
  "M2 11L12 2L22 11H20V22H14V15H10V22H4V11Z",
];
function Tools({ f, top }: { f: number; top: boolean }) {
  const t = track(f, [126, 130, 137, 145, 151], [0, 0.07, 0.5, 0.94, 1]);
  const y = top ? 165 : 253;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const start = top ? (i === 3 ? 89 : 79) : 104 - 3 * i;
        const x = top ? 233 + 33 * i : 435 + 28 * i;
        const target = top ? 394 + 33 * i : 250 + 34 * i;
        const early = (
          f < 87
            ? [6, 4, 5, 12]
            : f < 94
              ? [3, 9, 11, 12]
              : f < 100
                ? [3, 9, 11, 4, 8, 4, 10, 7]
                : f < 105
                  ? [6, 8, 10, 12, 8, 4, 10, 7]
                  : f < 111
                    ? [7, 8, 10, 7, 10, 4, 8, 11]
                    : f < 116
                      ? [7, 4, 5, 7, 8, 9, 8, 11]
                      : f < 122
                        ? [0, 4, 5, 6, 8, 9, 7, 11]
                        : [0, 1, 2, 3, 4, 9, 7, 5]
        )[i + (top ? 0 : 4)];
        const id =
          f < 143
            ? early
            : f < 154
              ? [10, 2, 3, 8, 4, 6, 9, 1][i + (top ? 0 : 4)]
              : f < 164
                ? [10, 7, 4, 0, 8, 3, 4, 6][i + (top ? 0 : 4)]
                : [5, 11, 12, 0, 3, 1, 2, 0][i + (top ? 0 : 4)];
        if (f < start || f >= (top ? 181 : 175) || (i === 3 && f >= 143))
          return null;
        const pos = x + (target - x) * t;
        return (
          <path
            key={i}
            d={marks[id]}
            transform={`translate(${pos - 12} ${y - 12 + Math.sin(t * Math.PI) * 4 * i})`}
            fill={[0, 1, 5, 6, 9, 11, 12].includes(id) ? "white" : "none"}
            stroke="white"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        );
      })}
    </>
  );
}
const services = [
  "Brand Identity",
  "Brand Strategy",
  "Brand Story",
  "Graphic Design",
  "Video Production",
  "Video Editing",
  "Content Strategy",
  "Platform Branding",
  "Growth Marketing",
  "Video Editing",
  "Graphic Design",
  "Video Production",
  "Video Editing",
  "Growth Marketing",
  "Content Strategy",
  "Brand Story",
  "Brand Identity",
  "Brand Strategy",
];
const widths = [
  295, 318, 252, 334, 371, 276, 359, 386, 384, 276, 334, 371, 276, 384, 359,
  252, 295, 318,
];
function Wheel({ f }: { f: number }) {
  const index = track(
    f,
    [
      260, 264, 268, 271, 286, 289, 293, 306, 310, 314, 324, 328, 331, 336, 340,
      344, 347, 350, 353, 356, 359, 365, 368, 371, 375,
    ],
    [
      0, 0.14, 0.88, 1, 1, 1.5, 2, 2, 2.55, 3, 3, 3.65, 4, 4.12, 5, 5.4, 6, 7,
      8, 9, 10, 11, 12, 13, 16,
    ],
  );
  const alpha = track(f, [243, 252, 258, 373, 378], [0, 0.62, 1, 1, 0]);
  return (
    <g opacity={alpha}>
      <circle cx="259" cy="203" r="6.5" />
      {services.map((s, i) => {
        const d = i - index,
          angle = d * 5.4,
          focus = Math.max(0, 1 - Math.abs(d));
        return (
          <text
            key={i}
            transform={`translate(${246 + 39 * focus - 2.2 * d * d} ${203 + 48 * d}) rotate(${angle})`}
            y="16"
            fontSize="49"
            fontWeight="175"
            textLength={widths[i]}
            lengthAdjust="spacingAndGlyphs"
            opacity={0.54 + 0.46 * focus}
          >
            {s}
          </text>
        );
      })}
    </g>
  );
}
export function Typography({ f }: { f: number }) {
  const zoom = track(f, [7, 17, 30, 46, 68], [0.89, 0.91, 0.96, 0.99, 1]);
  const word = (
    label: string,
    x: number,
    width: number,
    from: number,
    to: number,
    opacity = 1,
  ) =>
    f >= from && f < to ? (
      <text
        x={x}
        y={f >= 233 ? 216 : 220}
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        opacity={opacity}
      >
        {label}
      </text>
    ) : null;
  const play = track(
    f,
    [201, 210, 216, 222, 228, 231, 234, 237, 240, 243, 247],
    [406, 402, 392, 373, 337, 307, 258, 178, 125, 106, 102],
  );
  return (
    <svg
      width="736"
      height="414"
      fill="white"
      fontSize={39}
      fontWeight={350}
      letterSpacing="-1.6"
    >
      <g transform={`translate(360 207) scale(${zoom}) translate(-360 -207)`}>
        {word("Creativity", 156, 157, 8, 79)}
        {word("is", 320, 26, 16, 91)}
        {word("a", 421, 21, 34, 104)}
        {word("game,", 452, 105, 44, 98)}
      </g>
      {f >= 27 && f < 53 && (
        <g fill="none" stroke="#b8e8ff" opacity={0.55}>
          <path
            d="M444 203v-15h15M555 212v15h-15"
            strokeDasharray="30"
            strokeDashoffset={(f - 30) * 3}
          />
          {f >= 44 && <path d="M454 110v164M541 155v150" opacity=".45" />}
        </g>
      )}
      {f >= 36 && f < 64 && (
        <rect
          x={[156, 320, 358, 422, 452][Math.floor((f - 36) / 6)]}
          y="185"
          width={f < 42 ? 157 : 55}
          height="46"
          fill="#238ff7"
          opacity=".32"
        />
      )}
      <Tools f={f} top />
      <Tools f={f} top={false} />
      {word(
        "like",
        track(
          f,
          [123, 129, 133, 140, 198, 204, 210, 213, 218],
          [359, 354, 348, 345, 346, 340, 317, 293, 224],
        ),
        52,
        26,
        218,
        track(f, [214, 218], [1, 0]),
      )}
      {word(
        "and yes, we",
        track(f, [189, 195, 201, 204, 207, 211], [161, 157, 143, 129, 108, 53]),
        175,
        174,
        212,
        Math.min(track(f, [174, 176], [0.35, 1]), track(f, [208, 212], [1, 0])),
      )}
      <g fontWeight={465}>
        {word(
          "to play",
          play,
          104,
          183,
          378,
          track(f, [183, 185, 373, 378], [0.5, 1, 1, 0]),
        )}
      </g>
      {f >= 184 && f < 244 && (
        <circle
          cx={play + 109 + track(f, [232, 238, 244], [0, 35, 47])}
          cy={track(f, [232, 243], [216, 203])}
          r="3"
          opacity={track(f, [238, 244], [1, 0])}
        />
      )}
      {f >= 243 && <Wheel f={f} />}
    </svg>
  );
}
