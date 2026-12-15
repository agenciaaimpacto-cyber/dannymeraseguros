import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { WhatsAppBubble } from "../components/WhatsAppBubble";

const ITEMS = [
  "Tienes derecho a cambiarte",
  "Menos cuotas pagadas = mas devolucion",
  "Ya hay devoluciones reales",
];

export const Recap: React.FC = () => {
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
        background: theme.tealDark,
        padding: "0 80px",
        justifyContent: "center",
        gap: 56,
      }}
    >
      <div
        style={{
          fontFamily: theme.fontDisplay,
          fontWeight: 600,
          color: theme.paper,
        }}
      >
        <div style={{ fontSize: 40, color: theme.gold, opacity: titleIn }}>
          Guardate
        </div>
        <div
          style={{
            fontSize: 84,
            marginTop: -4,
            opacity: titleIn,
            translate: `0px ${interpolate(titleIn, [0, 1], [14, 0])}px`,
          }}
        >
          esto
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {ITEMS.map((item, i) => {
          const start = (0.5 + i * 0.35) * fps;
          const itemIn = interpolate(frame, [start, start + 0.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 20,
                opacity: itemIn,
                translate: `${interpolate(itemIn, [0, 1], [-12, 0])}px 0px`,
              }}
            >
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 34,
                  color: theme.gold,
                  fontWeight: 600,
                }}
              >
                {i + 1}
              </span>
              <span
                style={{
                  fontFamily: theme.fontBody,
                  fontSize: 36,
                  color: theme.paper,
                  fontWeight: 600,
                  lineHeight: 1.3,
                }}
              >
                {item}
              </span>
            </div>
          );
        })}
      </div>

      <WhatsAppBubble
        message="Hola Danny, quiero saber cuanto me devolverian"
        startFrame={2.0 * fps}
      />
    </AbsoluteFill>
  );
};
