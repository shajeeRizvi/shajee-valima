import { invite } from "../config";
import Ornament from "./Ornament";

export default function Finale() {
  return (
    <div className="scene__inner">
      <h2 className="section__title">Good to Know</h2>
      <Ornament />
      <p className="lead lead--small notice">{invite.goodToKnow}</p>

      <div className="finale">
        <div className="finale__mono">{invite.initials}</div>
        <p className="finale__names script">
          {invite.groom.split(" ")[0]} &amp; {invite.bride.split(" ")[0]}
        </p>
        <p className="finale__date">{invite.footerDate}</p>
        <p className="finale__tag">{invite.hashtag}</p>
      </div>
    </div>
  );
}