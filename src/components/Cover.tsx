import { invite } from "../config";

interface Props {
  open: boolean;
  onOpen: () => void;
}

export default function Cover({ open, onOpen }: Props) {
  return (
    <div
      className={`cover ${open ? "cover--open" : ""}`}
      onClick={onOpen}
      role="button"
      tabIndex={open ? -1 : 0}
      aria-label="Open invitation"
      aria-hidden={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen();
      }}
    >
      <div className="cover__frame">
        <p className="cover__eyebrow">THE WALIMA OF</p>
        <h1 className="cover__names script">
          {invite.groom.split(" ")[0]} &amp; {invite.bride.split(" ")[0]}
        </h1>

        <div className="cover__seal" aria-hidden="true">
          <span>{invite.initials}</span>
        </div>

        <p className="cover__tap">Tap to open</p>
      </div>
    </div>
  );
}
