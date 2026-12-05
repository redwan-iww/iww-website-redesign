import { ClientLogos } from "@/components/ClientLogos/ClientLogos";
import { ProofBar } from "@/components/ProofBar/ProofBar";
import s from "./ProofAndClients.module.css";

/**
 * Proof & clients (01-homepage section 3; reused on the Case studies hub).
 * White strip: proof bar, then the client logo row. No boxes, no dividers.
 */
export function ProofAndClients() {
  return (
    <section className={s.section}>
      <div className="container">
        <ProofBar />
        <div className={s.logos}>
          <ClientLogos />
        </div>
      </div>
    </section>
  );
}
