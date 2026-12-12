import Icon from "./Icon";
import Link from "next/link";
type Props = {
  label: string;
  title: string;
  lede: string;
  updated: string;
  sections: { index: string; title: string; content: string[] }[];
};
export function Legal({ label, title, lede, updated, sections }: Props) {
  return (
    <article className="studio studio-section legal">
      <div className="studio-wrap">
        <p className="overline">{label}</p>
        <h1>{title}</h1>
        <p>{lede}</p>
        <small>Last updated · {updated}</small>
        {sections.map((s) => (
          <section key={s.index} id={"s-" + s.index}>
            <h2>{s.title}</h2>
            <ul>
              {s.content.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
        <Link className="text-link" href="/#contact">
          Contact FlowFoundry <Icon />
        </Link>
      </div>
    </article>
  );
}
