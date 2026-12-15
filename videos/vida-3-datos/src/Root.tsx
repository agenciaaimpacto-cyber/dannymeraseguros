import { Composition } from "remotion";
import { DesgravamenReel } from "./DesgravamenReel";

const FPS = 30;
const TOTAL_SECONDS = 3 + 5 + 5.5 + 5.5 + 4 + 6 + 5; // 34.5s

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DesgravamenReel"
        component={DesgravamenReel}
        durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
