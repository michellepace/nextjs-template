import { fc } from "@fast-check/vitest";

// Same inputs every run, so an unrelated PR can't fail at random
fc.configureGlobal({ seed: 1 });
