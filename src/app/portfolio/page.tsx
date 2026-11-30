import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, graph, itemListSchema, productListSchema, webPageSchema } from "@/lib/schema";
import { WEBSITE_DEMOS } from "@/lib/site";
import View from "./view";

const PATH = "/portfolio";
const TRAIL = [{ name: "Portfolio", path: "/portfolio" }];
const DESCRIPTION = "Explore Ventrivon for startup networking, Orivyntra for hospital operations, and the Allocira concept for law firm profit-sharing, plus five website design demos.";

export const metadata = pageMeta({
  title: "Ventrivon, Orivyntra, Allocira & Website Design Portfolio",
  description: DESCRIPTION,
  path: PATH,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: PATH,
            name: "Portfolio",
            description: DESCRIPTION,
            breadcrumb: TRAIL,
          }),
          breadcrumbSchema(PATH, TRAIL),
          productListSchema(PATH),
          itemListSchema(
            PATH,
            WEBSITE_DEMOS.map((demo) => ({
              name: demo.name,
              path: demo.url,
            }))
          )
        )}
      />
      <View />
    </>
  );
}
