import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { plexMono, inter } from "../fonts";

export type CodeLine = {
  readonly key: string;
  readonly value: string;
  readonly valueColor?: string;
};

type Props = {
  readonly filename: string;
  readonly lines: readonly CodeLine[];
  readonly resultLabel?: string;
  readonly resultValue?: string;
  readonly startFrame?: number; // frame (relative to scene) this card starts animating in
};

export const CodeCard: React.FC<Props> = ({
  filename,
  lines,
  resultLabel,
  resultValue,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame() - startFrame;
  const { fps } = useVideoConfig();

  const cardIn = interpolate(frame, [0, 0.35 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const lineStagger = 0.18 * fps;
  const linesStart = 0.25 * fps;
  const resultStart = linesStart + lines.length * lineStagger + 0.1 * fps;

  const resultIn = interpolate(
    frame,
    [resultStart, resultStart + 0.3 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.4)),
    },
  );

  return (
    <div
      style={{
        background: theme.ink,
        borderRadius: 14,
        padding: "34px 38px",
        width: "100%",
        boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        opacity: cardIn,
        translate: `0px ${interpolate(cardIn, [0, 1], [24, 0])}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 24,
          paddingBottom: 18,
          borderBottom: "1px solid rgba(250,250,247,0.12)",
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          {["#E2685A", "#E7B84B", "#4FB57B"].map((c) => (
            <div
              key={c}
              style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: c,
                opacity: 0.85,
              }}
            />
          ))}
        </div>
        <div
          style={{
            fontFamily: plexMono,
            fontSize: 24,
            color: "rgba(250,250,247,0.55)",
            marginLeft: 8,
          }}
        >
          {filename}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {lines.map((line, i) => {
          const lineIn = interpolate(
            frame,
            [linesStart + i * lineStagger, linesStart + i * lineStagger + 0.22 * fps],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            },
          );
          return (
            <div
              key={line.key}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: plexMono,
                fontSize: 30,
                opacity: lineIn,
                translate: `${interpolate(lineIn, [0, 1], [-10, 0])}px 0px`,
              }}
            >
              <span style={{ color: "rgba(250,250,247,0.5)" }}>
                {line.key}
              </span>
              <span style={{ color: line.valueColor ?? theme.paper, fontWeight: 600 }}>
                {line.value}
              </span>
            </div>
          );
        })}
      </div>

      {resultLabel && resultValue ? (
        <div
          style={{
            marginTop: 28,
            paddingTop: 24,
            borderTop: "1px solid rgba(250,250,247,0.12)",
            display: "flex",
            alignItems: "baseline",
            gap: 14,
            opacity: resultIn,
            scale: interpolate(resultIn, [0, 1], [0.92, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontSize: 24,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              color: theme.tealDark,
              background: theme.gold,
              padding: "6px 14px",
              borderRadius: 999,
            }}
          >
            {resultLabel}
          </span>
          <span
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: 56,
              fontWeight: 600,
              color: theme.gold,
            }}
          >
            {resultValue}
          </span>
        </div>
      ) : null}
    </div>
  );
};
