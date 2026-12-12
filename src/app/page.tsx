import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, productListSchema, webPageSchema } from "@/lib/schema";
import Home from "./view";

const description =
  "Explore founder-led AI automation, websites and custom software from FlowFoundry AI Solutions in Greater Vijayawada. View working products and book a consultation.";

export const metadata = pageMeta({
  title: "FlowFoundry AI Solutions | AI, Automation & Software",
  absoluteTitle: true,
  description,
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            name: "FlowFoundry AI Solutions",
            description,
          }),
          productListSchema("/"),
        )}
      />
      <Home />
    </>
  );
}
