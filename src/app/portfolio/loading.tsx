import { Container } from "@/components/ui";
import { PRODUCTS } from "@/lib/content/products";
import {
  CardGridSkeleton,
  HeadingSkeleton,
  HeroSkeleton,
  LoadingStatus,
} from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="w-full overflow-x-clip">
      <LoadingStatus />
      <HeroSkeleton />
      <section className="w-full bg-surface py-20 lg:py-24" aria-hidden="true">
        <Container>
          <HeadingSkeleton />
          <CardGridSkeleton
            count={PRODUCTS.length}
            media={false}
            className="mt-12 lg:mt-16"
          />
        </Container>
      </section>
    </div>
  );
}
