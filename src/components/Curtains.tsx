export type CurtainState = "idle" | "closing" | "closed" | "opening" | "done";

export default function Curtains({ state }: { state: CurtainState }) {
  return (
    <div className="curtains" data-state={state} aria-hidden="true">
      <div className="curtain curtain--l" />
      <div className="curtain curtain--r" />
    </div>
  );
}