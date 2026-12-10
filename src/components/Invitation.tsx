import { invite } from "../config";
import NavButtons from "./NavButtons";

interface Props {
  onBack: () => void;
  onNext: () => void;
}

// Content of the printed card. Edit here.
const card = {
  intro: "Ba-Fazl-e-Khuda (SWT), Ba-Waseela-e-Muhammad-o-Aal-e-Muhammad (AS), we cordially invite you to the",
  event: "Valima Ceremony",
  groom: "Shajee Hassan",
  groomParent: "S/O Shams-ul-Hassan Rizvi",
  bride: "Maha Zehra",
  brideParent: "D/O Syed Jawed Ali Rizvi",
  inshallah: "Insh'Allah On",
  date: "Saturday, 26th December 2026",
  venue: "Eden Banquet",
  address: "Gulshan-e-Azeem Sector 35 A, Scheme 33.",
  program: [
    { label: "Gathering", time: "9 PM" },
    { label: "Dinner", time: "10 PM" },
  ],
  closing: ["Awaiting to Welcome", "All Family Members"],
};

export default function Invitation({ onBack, onNext }: Props) {
  return (
    <div className="scene__inner inv">
      <p className="inv__bismillah arabic">{invite.bismillah}</p>

      <p className="inv__small inv__small--caps">{card.intro}</p>
      <h2 className="inv__event script">{card.event}</h2>

      <p className="inv__small">of</p>
      <p className="inv__name script">{card.groom}</p>
      <p className="inv__parent">{card.groomParent}</p>

      <p className="inv__small">with</p>
      <p className="inv__name script">{card.bride}</p>
      <p className="inv__parent">{card.brideParent}</p>

      <div className="inv__rule" aria-hidden="true">
        <span>✦</span>
      </div>

      <p className="inv__when inv__when--light">{card.inshallah}</p>
      <p className="inv__when">{card.date}</p>
      <p className="inv__small">at</p>
      <p className="inv__venue">{card.venue}</p>
      <p className="inv__address">{card.address}</p>

      <div className="inv__program">
        <p className="inv__program-title">Program</p>
        <ul>
          {card.program.map((p) => (
            <li key={p.label}>
              <span>{p.label}</span>
              <i className="inv__dots" aria-hidden="true" />
              <span>{p.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="inv__closing">
        {card.closing[0]}
        <br />
        {card.closing[1]}
      </p>

      <NavButtons onBack={onBack} onNext={onNext} />
    </div>
  );
}