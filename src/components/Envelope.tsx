import { invite } from "../config";

interface Props {
  opened: boolean;
  onOpen: () => void;
}

export default function Envelope({ opened, onOpen }: Props) {
  return (
    <div className={`envelope ${opened ? "envelope--open" : ""}`}>
      <button
        type="button"
        className="env-btn"
        onClick={onOpen}
        aria-label="Open invitation"
      >
        <div className="env-float">
          <div className="env">
            <div className="env__back" />

            <div className="env__letter">
              <p className="env__bismillah arabic">{invite.bismillah}</p>
              <p className="env__eyebrow">The Walima of</p>
              <p className="env__names script">
                {invite.groom.split(" ")[0]} &amp; {invite.bride.split(" ")[0]}
              </p>
            </div>

            <div className="env__pocket" />
            <div className="env__flap" />
            <div className="env__line" />

            <div className="env__seal">
              <span className="script">{invite.initials}</span>
            </div>
          </div>
          <div className="env-shadow" />
        </div>
      </button>

      <p className="envelope__tap">Tap to open</p>
    </div>
  );
}