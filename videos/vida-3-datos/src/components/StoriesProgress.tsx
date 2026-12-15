import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { plexMono } from "../fonts";

type Props = {
  readonly total: number;
  readonly current: number; // 1-based
  readonly sceneDurationInFrames: number;
};

export const StoriesProgress: React.FC<Props> = ({
  total,
  current,
  sceneDurationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fillPct = interpolate(
    frame,
    [0, sceneDurationInFrames * 0.6],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const enter = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 100,
        left: 80,
        right: 80,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        opacity: enter,
      }}
    >
      <div style={{ display: "flex", gap: 10 }}>
        {Array.from({ length: total }).map((_, i) => {
          const segIndex = i + 1;
          const pct =
            segIndex < current ? 100 : segIndex === current ? fillPct : 0;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                background: "rgba(250,250,247,0.25)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: "100%",
                  background: theme.gold,
                }}
              />
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: plexMono,
          fontSize: 24,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(250,250,247,0.6)",
        }}
      >
        {String(current).padStart(2, "0")} · DATO
      </div>
    </div>
  );
};
