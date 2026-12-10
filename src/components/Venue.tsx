import { invite } from "../config";
import NavButtons from "./NavButtons";

interface Props {
  onBack: () => void;
}

export default function Venue({ onBack }: Props) {
  const q = encodeURIComponent(invite.mapQuery);
  const embed = `https://www.google.com/maps?q=${q}&output=embed`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${q}`;

  return (
    <div className="scene__inner">
      <h2 className="section__title">Venue</h2>

      <div className="venue">
        <p className="eyebrow">Valima · Saturday, 26 December</p>
        <h3 className="venue__name">{invite.venueName}</h3>
        <p className="venue__addr">{invite.venueAddressFull}</p>

        <div className="venue__map" data-noswipe>
          <iframe
            title="Venue map"
            src={embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          className="btn"
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Directions
        </a>
      </div>

      <NavButtons onBack={onBack} />
    </div>
  );
}