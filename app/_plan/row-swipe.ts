import { bindDrag } from "@ui-sdk/core";

const PIXELS_BEFORE_SWIPING = 8;
export const SHARE_OF_ROW_TO_SWIPE = 0.35;

type SwipeDirection = "left" | "right";

export interface Swipe {
  id: string;
  direction: SwipeDirection;
  offset: number;
  progress: number;
}

interface RowSwipeOptions {
  canSwipe: (id: string, direction: SwipeDirection) => boolean;
  onSwipe: (swipe: Swipe | null) => void;
  onSwiped: (id: string, direction: SwipeDirection) => void;
}

export function createRowSwipe({
  canSwipe,
  onSwipe,
  onSwiped,
}: RowSwipeOptions) {
  let stopFollowing: (() => void) | undefined;

  function stop(): void {
    stopFollowing?.();
    onSwipe(null);
  }

  function pointerdown(
    press: PointerEvent,
    id: string,
    row: HTMLElement,
  ): void {
    stop();
    let startX = press.clientX;
    let direction: SwipeDirection = "right";
    let progress = 0;

    stopFollowing = bindDrag(row, press, {
      threshold: PIXELS_BEFORE_SWIPING,
      onStart: ({ clientX, clientY }) => {
        startX = clientX;
        const movedX = clientX - press.clientX;
        const movedY = clientY - press.clientY;
        direction = movedX > 0 ? "right" : "left";
        return Math.abs(movedX) > Math.abs(movedY) && canSwipe(id, direction);
      },
      onMove: ({ x }) => {
        const sign = direction === "right" ? 1 : -1;
        const distance = Math.max(0, (x - startX) * sign);
        progress = Math.min(
          1,
          distance / (row.offsetWidth * SHARE_OF_ROW_TO_SWIPE),
        );
        onSwipe({ id, direction, offset: distance * sign, progress });
      },
      onEnd: (_release, cancelled) => {
        onSwipe(null);
        if (progress === 1 && !cancelled) onSwiped(id, direction);
      },
    });
  }

  return { pointerdown, stop };
}
