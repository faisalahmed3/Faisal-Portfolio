import { iv } from "./Reveal";

interface Props {
  n: string;
  label: string;
  lead: string;
  accent: string;
  id?: string;
}

/** Section tag ("03 — Selected work") + heading ending in one serif-italic word. */
export function SectionHead({ n, label, lead, accent, id }: Props) {
  return (
    <header>
      <p className="tag rv">
        <b>{n}</b>
        <span aria-hidden>—</span>
        <span>{label}</span>
      </p>
      <h2 className="h2" id={id}>
        <span className="rv-mask" style={iv(1)}>
          <span>
            {lead} <em>{accent}</em>
          </span>
        </span>
      </h2>
    </header>
  );
}
