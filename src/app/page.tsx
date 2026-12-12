import { services } from "@/lib/studio";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import {
  graph,
  productListSchema,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";
import Home from "./view";

const description =
  "FlowFoundry AI Solutions builds professional websites, e-commerce stores, AI assistants, business automation and custom software for businesses in India and worldwide.";

export const metadata = pageMeta({
  title: "FlowFoundry AI Solutions | Websites, AI Automation & Custom Software",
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
          ...services.map((s) =>
            serviceSchema({
              path: "/#service-" + s.id,
              name: s.title,
              serviceType: s.title,
              description: s.body,
            }),
          ),
        )}
      />
      <Home />
    </>
  );
}
