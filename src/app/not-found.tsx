import Icon from "@/components/Icon";
import Link from "next/link";
export default function NotFound() {
  return (
    <section className="studio studio-section">
      <div className="studio-wrap">
        <p className="overline">404</p>
        <h1>Page not found.</h1>
        <Link className="text-link" href="/#home">
          Return to the homepage <Icon />
        </Link>
      </div>
    </section>
  );
}
