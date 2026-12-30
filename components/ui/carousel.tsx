import {
  CarouselItem as UnstyledCarouselItem,
  CarouselNext as UnstyledCarouselNext,
  CarouselPrevious as UnstyledCarouselPrevious,
  CarouselViewport as UnstyledCarouselViewport,
} from "@ui-sdk/react/carousel";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { buttonClassName } from "./button-look";
import type { Unstyled } from "./unstyled";

export {
  Carousel,
  CarouselContent,
  createCarouselController,
} from "@ui-sdk/react/carousel";

export function CarouselViewport(
  props: Unstyled<typeof UnstyledCarouselViewport>,
) {
  return (
    <UnstyledCarouselViewport
      {...props}
      className="scrollbar-none rounded-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    />
  );
}

export function CarouselItem(props: Unstyled<typeof UnstyledCarouselItem>) {
  return <UnstyledCarouselItem {...props} className="basis-full" />;
}

export function CarouselPrevious(
  props: Unstyled<typeof UnstyledCarouselPrevious>,
) {
  return (
    <UnstyledCarouselPrevious
      {...props}
      className={buttonClassName({ shape: "icon" })}
    >
      <ChevronLeftIcon aria-hidden />
    </UnstyledCarouselPrevious>
  );
}

export function CarouselNext(props: Unstyled<typeof UnstyledCarouselNext>) {
  return (
    <UnstyledCarouselNext
      {...props}
      className={buttonClassName({ shape: "icon" })}
    >
      <ChevronRightIcon aria-hidden />
    </UnstyledCarouselNext>
  );
}
