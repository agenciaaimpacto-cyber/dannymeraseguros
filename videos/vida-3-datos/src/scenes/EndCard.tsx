import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const legalIn = interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: theme.paper,
        padding: "0 80px",
        justifyContent: "center",
        gap: 28,
      }}
    >
      <div
        style={{
          fontFamily: theme.fontDisplay,
          fontWeight: 600,
          fontSize: 58,
          lineHeight: 1.15,
          color: theme.tealDark,
          opacity: titleIn,
          translate: `0px ${interpolate(titleIn, [0, 1], [14, 0])}px`,
        }}
      >
        Seguro de desgravamen
        <br />
        <span style={{ color: theme.goldDeep }}>con devolucion</span>
      </div>

      <div
        style={{
          fontFamily: theme.fontBody,
          fontSize: 23,
          lineHeight: 1.55,
          color: theme.inkDim,
          opacity: legalIn,
          maxWidth: "88%",
        }}
      >
        Devolucion sujeta a evaluacion de tu seguro de desgravamen actual, tu
        institucion financiera y tus cuotas pagadas. No aplica para creditos
        Hipotecarios, Cajas de Compensacion ni Forum. Valores de ejemplo,
        aproximados.
        <br />
        <br />
        Danny Mera, Agente Comercial de Grupo Insurex (Mueve Seguro).
      </div>
    </AbsoluteFill>
  );
};
