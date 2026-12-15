import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { StoriesProgress } from "../components/StoriesProgress";
import { CodeCard, type CodeLine } from "../components/CodeCard";

type Props = {
  readonly index: number;
  readonly total: number;
  readonly durationInFrames: number;
  readonly eyebrow: string;
  readonly title: string;
  readonly filename: string;
  readonly lines: readonly CodeLine[];
  readonly resultLabel?: string;
  readonly resultValue?: string;
  readonly dark?: boolean;
};

export const DatoScene: React.FC<Props> = ({
  index,
  total,
  durationInFrames,
  eyebrow,
  title,
  filename,
  lines,
  resultLabel,
  resultValue,
  dark = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = interpolate(frame, [0.15 * fps, 0.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: dark ? theme.tealDark : theme.paper,
      }}
    >
      <StoriesProgress total={total} current={index} sceneDurationInFrames={durationInFrames} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: "0 80px",
          paddingTop: 260,
          gap: 48,
        }}
      >
        <div
          style={{
            fontFamily: theme.fontMono,
            fontSize: 26,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: theme.gold,
            opacity: titleIn,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: theme.fontDisplay,
            fontWeight: 600,
            fontSize: 72,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            color: dark ? theme.paper : theme.tealDark,
            opacity: titleIn,
            translate: `0px ${interpolate(titleIn, [0, 1], [14, 0])}px`,
            marginTop: -32,
            whiteSpace: "pre-line",
          }}
        >
          {title}
        </div>

        <CodeCard
          filename={filename}
          lines={lines}
          resultLabel={resultLabel}
          resultValue={resultValue}
          startFrame={0.5 * fps}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
