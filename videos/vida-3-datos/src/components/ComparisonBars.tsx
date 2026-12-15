import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { inter } from "../fonts";

type Row = {
  readonly label: string;
  readonly sublabel: string;
  readonly pct: number; // 0-100, visual bar length
  readonly color: string;
  readonly startFrame: number;
};

type Props = {
  readonly rows: readonly Row[];
  readonly textColor?: string;
  readonly trackColor?: string;
};

export const ComparisonBars: React.FC<Props> = ({
  rows,
  textColor = theme.paper,
  trackColor = "rgba(250,250,247,0.12)",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
      {rows.map((row) => {
        const localFrame = frame - row.startFrame;
        const grow = interpolate(
          localFrame,
          [0, 0.7 * fps],
          [0, row.pct],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          },
        );
        const labelIn = interpolate(localFrame, [0, 0.25 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div key={row.label} style={{ opacity: labelIn }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
                fontFamily: inter,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 700, color: textColor }}>
                {row.label}
              </span>
              <span style={{ fontSize: 28, color: row.color, fontWeight: 700 }}>
                {row.sublabel}
              </span>
            </div>
            <div
              style={{
                height: 28,
                borderRadius: 14,
                background: trackColor,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${grow}%`,
                  height: "100%",
                  borderRadius: 14,
                  background: row.color,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
