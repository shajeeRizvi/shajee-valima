import { invite } from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__mono">{invite.initials}</div>
      <p className="footer__names script">
        {invite.groom.split(" ")[0]} &amp; {invite.bride.split(" ")[0]}
      </p>
      <p className="footer__date">{invite.footerDate}</p>
      <p className="footer__tag">{invite.hashtag}</p>
    </footer>
  );
}
