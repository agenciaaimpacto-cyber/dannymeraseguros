import { Sequence, useVideoConfig } from "remotion";
import { Hook } from "./scenes/Hook";
import { DatoScene } from "./scenes/DatoScene";
import { Truco } from "./scenes/Truco";
import { Recap } from "./scenes/Recap";
import { EndCard } from "./scenes/EndCard";

export const DesgravamenReel: React.FC = () => {
  const { fps } = useVideoConfig();

  const d = {
    hook: 3 * fps,
    dato1: 5 * fps,
    dato2: 5.5 * fps,
    dato3: 5.5 * fps,
    truco: 4 * fps,
    recap: 6 * fps,
    end: 5 * fps,
  };

  let t = 0;
  const starts = {
    hook: t,
    dato1: (t += d.hook),
    dato2: (t += d.dato1),
    dato3: (t += d.dato2),
    truco: (t += d.dato3),
    recap: (t += d.truco),
    end: (t += d.recap),
  };

  return (
    <>
      <Sequence name="Hook" from={starts.hook} durationInFrames={d.hook}>
        <Hook />
      </Sequence>

      <Sequence name="Dato 1 - Portabilidad" from={starts.dato1} durationInFrames={d.dato1}>
        <DatoScene
          index={1}
          total={3}
          durationInFrames={d.dato1}
          eyebrow="Dato 01"
          title={"Tienes derecho\na cambiarte"}
          filename="portabilidad.js"
          lines={[
            { key: "seguro_actual", value: '"desgravamen"' },
            { key: "lo_elige", value: "el banco", valueColor: "#E2685A" },
            { key: "derecho_legal", value: "true", valueColor: "#4FB57B" },
          ]}
          resultLabel="Ley N 21.236"
          resultValue="Portabilidad"
        />
      </Sequence>

      <Sequence name="Dato 2 - Cuotas" from={starts.dato2} durationInFrames={d.dato2}>
        <DatoScene
          index={2}
          total={3}
          durationInFrames={d.dato2}
          eyebrow="Dato 02"
          title={"Mientras menos\ncuotas pagadas,\nmas te devuelven"}
          filename="cuotas.js"
          lines={[
            { key: "cuotas_pagadas", value: "12 / 48" },
            { key: "prima_consumida", value: "25%" },
            { key: "potencial", value: "alto", valueColor: "#C9A227" },
          ]}
        />
      </Sequence>

      <Sequence name="Dato 3 - Caso real" from={starts.dato3} durationInFrames={d.dato3}>
        <DatoScene
          index={3}
          total={3}
          durationInFrames={d.dato3}
          eyebrow="Dato 03"
          title={"Ya lo hicimos:\ncaso real"}
          filename="caso_camila.js"
          lines={[
            { key: "cliente", value: '"Camila"' },
            { key: "institucion", value: "casa comercial" },
            { key: "cuotas_pendientes", value: "53" },
          ]}
          resultLabel="Abono al cliente"
          resultValue="$186.631"
        />
      </Sequence>

      <Sequence name="El truco" from={starts.truco} durationInFrames={d.truco}>
        <Truco />
      </Sequence>

      <Sequence name="Recap" from={starts.recap} durationInFrames={d.recap}>
        <Recap />
      </Sequence>

      <Sequence name="Cierre" from={starts.end} durationInFrames={d.end}>
        <EndCard />
      </Sequence>
    </>
  );
};
