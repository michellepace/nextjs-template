import { fc, test as property } from "@fast-check/vitest";
import { expect, test } from "vitest";
import { videoIdFromUrl, watchUrl } from "@/lib/youtube-url";

test.for([
  "https://www.youtube.com/watch?v=sQt4LegDay1",
  "https://youtu.be/sQt4LegDay1?si=share-token",
  "youtube.com/watch?list=PL123&v=sQt4LegDay1&t=90s",
  "https://m.youtube.com/watch?v=sQt4LegDay1",
  "https://www.youtube.com/shorts/sQt4LegDay1",
  "https://www.youtube.com/live/sQt4LegDay1",
  "  https://youtu.be/sQt4LegDay1  ",
])("finds the video in %s", (url) => {
  expect(videoIdFromUrl(url)).toBe("sQt4LegDay1");
});

test.for([
  "",
  "squats",
  "https://vimeo.com/123456",
  "https://youtube.com/playlist?list=PL123",
  "https://youtu.be/short",
  "https://notyoutube.com/watch?v=sQt4LegDay1",
])("rejects %s", (url) => {
  expect(videoIdFromUrl(url)).toBeNull();
});

property.prop([fc.stringMatching(/^[\w-]{11}$/)])(
  "any watch link leads back to its video",
  (id) => {
    expect(videoIdFromUrl(watchUrl(id))).toBe(id);
  },
);

property.prop([fc.string()])("any text is handled without throwing", (text) => {
  expect(() => videoIdFromUrl(text)).not.toThrow();
});
