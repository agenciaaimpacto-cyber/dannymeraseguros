import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1In = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const line2In = interpolate(frame, [0.2 * fps, 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: theme.tealDark,
        justifyContent: "center",
        padding: "0 80px",
      }}
    >
      <div
        style={{
          fontFamily: theme.fontDisplay,
          fontWeight: 600,
          fontSize: 92,
          lineHeight: 1.08,
          letterSpacing: "-0.01em",
          color: theme.paper,
          opacity: line1In,
          translate: `0px ${interpolate(line1In, [0, 1], [16, 0])}px`,
        }}
      >
        El seguro que
        <br />
        nadie revisa
      </div>
      <div
        style={{
          fontFamily: theme.fontDisplay,
          fontWeight: 600,
          fontSize: 92,
          lineHeight: 1.08,
          letterSpacing: "-0.01em",
          color: theme.gold,
          marginTop: 10,
          opacity: line2In,
          translate: `0px ${interpolate(line2In, [0, 1], [16, 0])}px`,
        }}
      >
        te puede devolver
        <br />
        plata
      </div>
    </AbsoluteFill>
  );
};
