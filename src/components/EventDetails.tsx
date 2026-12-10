import { invite } from "../config";
import Ornament from "./Ornament";

export default function EventDetails() {
  return (
    <div className="scene__inner">
      <h2 className="section__title">Valima Reception</h2>
      <Ornament />

      <article className="card">
        <h3 className="card__title script">{invite.eventName}</h3>
        <p className="card__when">
          {invite.fullDateLabel}
          <br />
          {invite.timeLabel}
        </p>
        <div className="card__rule" />
        <p className="card__where">
          {invite.venueName}
          <br />
          {invite.venueAddressShort}
        </p>
      </article>
    </div>
  );
}