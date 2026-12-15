import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { ComparisonBars } from "../components/ComparisonBars";

export const Truco: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: theme.gold,
        padding: "0 80px",
        justifyContent: "center",
        gap: 60,
      }}
    >
      <div
        style={{
          fontFamily: theme.fontDisplay,
          fontWeight: 600,
          color: theme.tealDark,
        }}
      >
        <div
          style={{ fontSize: 40, opacity: titleIn }}
        >
          Ese es
        </div>
        <div
          style={{
            fontSize: 88,
            marginTop: -6,
            opacity: titleIn,
            translate: `0px ${interpolate(titleIn, [0, 1], [14, 0])}px`,
          }}
        >
          el truco
        </div>
      </div>

      <ComparisonBars
        textColor={theme.tealDark}
        trackColor="rgba(15,61,62,0.15)"
        rows={[
          {
            label: "El que te asignaron",
            sublabel: "nunca te avisan",
            pct: 28,
            color: theme.tealDark,
            startFrame: 0.5 * fps,
          },
          {
            label: "El que eliges tú",
            sublabel: "$186.631 de vuelta",
            pct: 100,
            color: theme.tealDark,
            startFrame: 1.1 * fps,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
