import { invite } from "../config";
import Reveal from "./Reveal";
import Ornament from "./Ornament";

export default function GoodToKnow() {
  return (
    <section className="section section--ivory">
      <Reveal>
        <h2 className="section__title">Good to Know</h2>
        <Ornament />
        <p className="lead lead--small notice">{invite.goodToKnow}</p>
      </Reveal>
    </section>
  );
}
