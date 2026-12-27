import "@fontsource-variable/dm-sans";
import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Typography, track } from "./type";
import orbit from "./orbit.json";

function Reel({ f }: { f: number }) {
  const rotation = track(
    f,
    [
      384, 393, 399, 405, 411, 417, 420, 426, 432, 438, 443, 450, 454, 461, 468,
      474, 478, 486, 493, 501,
    ],
    [
      0, 6, 11, 17, 24, 32, 36, 44, 54, 63, 72, 84, 91, 105, 120, 136, 141, 157,
      174, 200,
    ],
  );
  const dx = track(
    f,
    [383, 387, 390, 393, 399, 405, 411],
    [-270, -186, -109, -46, -15, -4, 0],
  );
  const dy = track(
    f,
    [382, 387, 390, 393, 396, 402, 409, 487, 490, 493, 495, 498, 501],
    [340, 221, 115, 61, 36, 10, 0, 0, -15, -62, -115, -234, -360],
  );
  const cards = [
    f < 395
      ? "crowd"
      : f < 398
        ? "helmet"
        : f < 401
          ? "eye"
          : f < 410
            ? "shop"
            : f < 419
              ? "news"
              : "portrait",
    f < 419 ? "brand" : f < 440 ? "red" : "paper",
    f < 449 ? "seal" : "purple",
    f < 458 ? "scheme" : "map",
    f < 470 ? "chart" : "growth",
    "actor",
    "cup",
    "shop",
    "map",
    f < 395 ? "ride" : "city",
  ];
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx}px,${dy}px) rotate(${-dx * 0.075}deg)`,
        perspective: 800,
        perspectiveOrigin: "372px 207px",
      }}
    >
      {cards.map((name, i) => {
        const deg = i * 36 - rotation,
          depth = Math.cos((deg * Math.PI) / 180);
        return (
          <Img
            key={i}
            src={staticFile(name + ".webp")}
            style={{
              position: "absolute",
              left: 313,
              top: 131,
              width: 118,
              height: 152,
              borderRadius: 12,
              transform: `rotateY(${deg}deg) translateZ(236px)`,
              zIndex: Math.round(100 + depth * 100),
              filter:
                name === "seal"
                  ? `brightness(${track(f, [423, 434], [0.07, 1])})`
                  : undefined,
              boxShadow: "0 5px 18px #0005",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}
function Signature({ f }: { f: number }) {
  const positions = orbit[Math.max(0, Math.min(orbit.length - 1, f - 508))];
  return (
    <svg width="736" height="414" style={{ position: "absolute" }}>
      <g opacity={track(f, [506, 510], [0, 1])}>
        {[0, 1, 2].map((i) => {
          const [x, y, w] = positions.slice(i * 3, i * 3 + 3);
          const stroke = [6, 15, 0][i];
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={(w - stroke) / 2}
              fill={i === 2 ? "white" : "none"}
              stroke="white"
              strokeWidth={stroke}
            />
          );
        })}
      </g>
      {[
        "M389 182H359Q343 182 350 197L386 213Q399 220 385 233H350",
        "M420 233V202C420 172 468 174 468 207Q468 233 441 233H420V210",
        "M537 182H507Q491 182 498 197L534 213Q547 220 533 233H499",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - track(f, [571 + i * 2, 579 + i * 2], [0, 1])}
          opacity={track(f, [571 + i * 2, 574 + i * 2], [0, 1])}
          strokeWidth="16"
          strokeLinejoin={i === 1 ? "miter" : "round"}
          strokeLinecap="round"
          fill="none"
          stroke="white"
        />
      ))}
      <clipPath id="wipe">
        <rect
          x="338"
          y="247"
          height="22"
          width={track(f, [582, 593], [0, 212])}
        />
      </clipPath>
      <image
        href={staticFile("caption.png")}
        x="338"
        y="249"
        width="212"
        height="16"
        clipPath="url(#wipe)"
      />
    </svg>
  );
}
function Film() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: "black", fontFamily: "DM Sans Variable" }}
    >
      <Img
        src={staticFile("blue.webp")}
        style={{
          position: "absolute",
          opacity: track(f, [533, 546, 566, 580], [1, 0, 0, 1]),
        }}
      />
      <AbsoluteFill>
        {f < 378 && <Typography f={f} />}
        {f >= 382 && f <= 501 && <Reel f={f} />}
        {f >= 506 && <Signature f={f} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
registerRoot(() => (
  <Composition
    id="Studio"
    component={Film}
    width={736}
    height={414}
    fps={30}
    durationInFrames={634}
  />
));
