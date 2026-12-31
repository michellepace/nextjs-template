import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
  createCarouselController,
} from "@/components/ui/carousel";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import {
  type Day,
  formatDayRange,
  shiftWeeks,
  weekContaining,
  weekTitle,
} from "@/lib/week";
import { WeekChart } from "./week-chart";

const WEEKS_EACH_WAY = 52;
const WEEKS_DRAWN_EACH_WAY = 4;
const PAGE_OF_THIS_WEEK = WEEKS_EACH_WAY + 1;
const pages = Array.from(
  { length: WEEKS_EACH_WAY * 2 + 1 },
  (_, index) => index + 1,
);

interface WeekPagerProps {
  today: Day;
  weeksFromNow: number;
  onWeeksFromNowChange: (weeksFromNow: number) => void;
  scheduledOn: (day: Day) => readonly ScheduledWorkout[];
}

export function WeekPager({
  today,
  weeksFromNow,
  onWeeksFromNowChange,
  scheduledOn,
}: WeekPagerProps) {
  const [carousel] = useState(createCarouselController);
  const heading = useRef<HTMLHeadingElement>(null);
  const currentPage = PAGE_OF_THIS_WEEK + weeksFromNow;
  const weekOfPage = (page: number) =>
    weekContaining(shiftWeeks(today, page - PAGE_OF_THIS_WEEK));
  const [firstDay, , , , , , lastDay] = weekOfPage(currentPage);

  return (
    <Carousel
      aria-label="Week"
      controller={carousel}
      defaultPage={PAGE_OF_THIS_WEEK}
      onPageChange={(page) => onWeeksFromNowChange(page - PAGE_OF_THIS_WEEK)}
      className="pb-5 xl:pb-2"
    >
      <header className="flex items-center pl-6 sm:pr-1 sm:pl-7 xl:px-0">
        <h1
          ref={heading}
          tabIndex={-1}
          className="mr-auto flex flex-wrap items-baseline gap-x-2 text-lg font-semibold outline-none"
        >
          {weekTitle(firstDay, today)}{" "}
          <span className="text-sm font-normal text-muted-foreground tabular-nums">
            {formatDayRange(firstDay, lastDay)}
          </span>
        </h1>
        {weeksFromNow !== 0 && (
          <Button
            onClick={() => {
              carousel.setPage(PAGE_OF_THIS_WEEK);
              heading.current?.focus();
            }}
          >
            Today
          </Button>
        )}
        <CarouselPrevious aria-label="Previous week" />
        <CarouselNext aria-label="Next week" />
      </header>
      <CarouselViewport>
        <CarouselContent>
          {pages.map((page) => (
            <CarouselItem key={page}>
              {Math.abs(page - currentPage) <= WEEKS_DRAWN_EACH_WAY && (
                <WeekChart
                  today={today}
                  week={weekOfPage(page)}
                  scheduledOn={scheduledOn}
                />
              )}
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
    </Carousel>
  );
}
