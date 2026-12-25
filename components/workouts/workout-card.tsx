import { CalendarPlusIcon } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Workout } from "@/lib/workouts";

export function WorkoutCard({
  workout,
  eager,
  onSchedule,
}: {
  workout: Workout;
  /** Load the thumbnail straight away: set for cards visible on page load */
  eager: boolean;
  onSchedule: (workout: Workout) => void;
}) {
  return (
    <Card className="h-full pt-0">
      <CardContent className="relative px-0">
        <Image
          src={workout.thumbnail}
          alt=""
          width={640}
          height={360}
          loading={eager ? "eager" : "lazy"}
          className="aspect-video w-full object-cover"
        />
        <Badge variant="secondary" className="absolute right-2 bottom-2">
          {workout.minutes} min
        </Badge>
      </CardContent>
      <CardHeader className="flex-1">
        <CardTitle>
          <h3>{workout.title}</h3>
        </CardTitle>
        <CardDescription>{workout.channel}</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => onSchedule(workout)}
        >
          <CalendarPlusIcon data-icon="inline-start" />
          Schedule <span className="sr-only">{workout.title}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
