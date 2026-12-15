import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { theme } from "../theme";
import { inter } from "../fonts";

type Props = {
  readonly message: string;
  readonly startFrame?: number;
};

export const WhatsAppBubble: React.FC<Props> = ({ message, startFrame = 0 }) => {
  const frame = useCurrentFrame() - startFrame;
  const { fps } = useVideoConfig();

  const bubbleIn = interpolate(frame, [0, 0.35 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const sendPulse = interpolate(
    frame,
    [0.35 * fps, 0.35 * fps + 0.15 * fps, 0.35 * fps + 0.3 * fps],
    [1, 1.15, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "#111B17",
        border: "1px solid rgba(250,250,247,0.1)",
        borderRadius: 16,
        padding: "20px 22px",
        opacity: bubbleIn,
        translate: `0px ${interpolate(bubbleIn, [0, 1], [18, 0])}px`,
      }}
    >
      <div
        style={{
          fontFamily: inter,
          fontSize: 28,
          color: theme.paper,
          flex: 1,
          lineHeight: 1.35,
        }}
      >
        {message}
      </div>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: theme.whatsapp,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          scale: sendPulse,
        }}
      >
        <svg viewBox="0 0 24 24" width={28} height={28} fill="#0F3D3E">
          <path d="M2 21l1.65-4.95A9 9 0 1112 21c-1.5 0-2.9-.37-4.13-1.02L2 21zm6.1-11.65c-.2-.45-.4-.46-.59-.47-.15-.01-.33-.01-.5-.01-.17 0-.46.06-.7.33-.24.26-.92.9-.92 2.2s.94 2.55 1.07 2.73c.13.17 1.84 2.8 4.46 3.92.62.27 1.11.43 1.49.55.63.2 1.2.17 1.65.1.5-.08 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.07-.11-.25-.17-.52-.3-.27-.14-1.56-.77-1.8-.86-.24-.09-.42-.14-.59.14-.17.27-.67.85-.82 1.03-.15.17-.3.19-.56.06-.27-.13-1.13-.42-2.15-1.33-.8-.71-1.33-1.59-1.49-1.86-.15-.27-.02-.41.12-.55.12-.12.27-.3.4-.46.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.46-.06-.14-.59-1.46-.82-2z" />
        </svg>
      </div>
    </div>
  );
};
