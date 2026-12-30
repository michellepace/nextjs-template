import { fc, test as propertyTest } from "@fast-check/vitest";
import { expect, test } from "vitest";
import { videoIdFromLink, youTubeUrl } from "./you-tube";

const VIDEO_ID = "zBTz636KeMA";

test.each([
  `https://www.youtube.com/watch?v=${VIDEO_ID}&list=PL123&index=4`,
  `https://m.youtube.com/watch?app=desktop&v=${VIDEO_ID}`,
  `https://youtu.be/${VIDEO_ID}?si=shared`,
  `youtu.be/${VIDEO_ID}`,
  `  https://www.youtube.com/shorts/${VIDEO_ID}  `,
  `https://www.youtube.com/live/${VIDEO_ID}`,
])("finds the video in %s", (link) => {
  expect(videoIdFromLink(link)).toBe(VIDEO_ID);
});

test.each([
  "",
  "yoga",
  "yoga stretch",
  "https://youtu.be/too-short",
  "https://www.youtube.com/@someone",
  `https://example.com/watch?v=${VIDEO_ID}`,
])("finds no video in '%s'", (text) => {
  expect(videoIdFromLink(text)).toBeUndefined();
});

propertyTest.prop([fc.stringMatching(/^[\w-]{11}$/)])(
  "recognises every link the app opens",
  (videoId) => {
    expect(videoIdFromLink(youTubeUrl(videoId))).toBe(videoId);
  },
);
