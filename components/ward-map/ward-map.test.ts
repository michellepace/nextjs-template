import { checkDirection, checkServer, mount } from "@ui-sdk/core/testing";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { wardMap, type WardMapOptions } from "@/components/ward-map/ward-map";

const options: WardMapOptions = {
  rows: 2,
  cols: 2,
  defaultValue: { "crypt-1": "vlad", "crypt-2": "rex" },
  refusal: (patientId, bedId) =>
    patientId === "vlad" && bedId === "sun-1" ? "sunrise is fatal" : undefined,
  patientLabel: (id) => (id === "vlad" ? "Vlad" : "Rex"),
  bedLabel: (id) => id.replace("-", " "),
};

const markup = `
  <root aria-label="Beds">
    <row id="crypt">
      <bed id="crypt-1" row="0" col="0" aria-label="crypt 1"><patient id="vlad">V</patient></bed>
      <bed id="crypt-2" row="0" col="1" aria-label="crypt 2"><patient id="rex">R</patient></bed>
    </row>
    <row id="sun">
      <bed id="sun-1" row="1" col="0" aria-label="sun 1"></bed>
      <bed id="sun-2" row="1" col="1" aria-label="sun 2"></bed>
    </row>
  </root>`;

let onOpenPatient: ReturnType<typeof vi.fn<(id: string) => void>>;
let view: ReturnType<typeof mountMap>;

function mountMap() {
  return mount(wardMap, { ...options, onOpenPatient }, markup);
}

function bed(id: string): HTMLElement {
  const element = view.part("bed", id);
  if (!element) throw new Error(`No bed ${id}`);
  return element;
}

beforeEach(() => {
  vi.stubGlobal("__UI_SDK_STRICT__", true);
  onOpenPatient = vi.fn<(id: string) => void>();
  view = mountMap();
});

afterEach(() => {
  view.unmount();
  vi.unstubAllGlobals();
});

test("is one tab stop, and arrows move in both directions", async () => {
  await view.keys("Tab");
  expect(document.activeElement).toBe(bed("crypt-1"));
  expect(view.root.querySelectorAll('[tabindex="0"]')).toHaveLength(1);

  await view.keys("ArrowRight", "ArrowDown");
  expect(document.activeElement).toBe(bed("sun-2"));
  await view.keys("ArrowLeft", "ArrowUp");
  expect(document.activeElement).toBe(bed("crypt-1"));
});

test("arrows start from the focused bed, however focus got there", async () => {
  bed("crypt-2").focus();
  await view.keys("ArrowDown");
  expect(document.activeElement).toBe(bed("sun-2"));
});

test("arrows start from a bed focused before the map was listening", async () => {
  window.addEventListener("focus", (event) => event.stopPropagation(), {
    capture: true,
    once: true,
  });
  bed("crypt-2").focus();
  await view.keys("ArrowDown");
  expect(document.activeElement).toBe(bed("sun-2"));
});

test("Enter opens the patient in a bed, and does nothing on an empty one", async () => {
  await view.keys("Tab", "Enter");
  expect(onOpenPatient).toHaveBeenCalledExactlyOnceWith("vlad");
  await view.keys("ArrowDown", "Enter");
  expect(onOpenPatient).toHaveBeenCalledOnce();
});

test("Space picks a patient up and drops them in an empty bed", async () => {
  await view.keys("Tab", "Space");
  expect(bed("crypt-1").hasAttribute("data-lifted")).toBe(true);
  await view.keys("ArrowRight", "ArrowDown", "Space");

  expect(view.state.value).toEqual({ "sun-2": "vlad", "crypt-2": "rex" });
  expect(view.state.lifted).toBeNull();
  expect(document.activeElement).toBe(bed("sun-2"));
  expect(view.announced.at(-1)).toBe("Vlad moved to sun 2.");
  expect(view.changes.find(({ key }) => key === "value")).toMatchObject({
    reason: "move-key",
    source: "keyboard",
  });
});

test("dropping on a taken bed swaps the two patients", async () => {
  await view.keys("Tab", "Space", "ArrowRight", "Space");
  expect(view.state.value).toEqual({ "crypt-1": "rex", "crypt-2": "vlad" });
});

test("a bed that refuses the patient says why and keeps them in the air", async () => {
  await view.keys("Tab", "Space", "ArrowDown");
  expect(bed("sun-1").getAttribute("aria-disabled")).toBe("true");
  expect(bed("sun-2").hasAttribute("aria-disabled")).toBe(false);
  await view.keys("Space");

  expect(view.state.value).toEqual(options.defaultValue);
  expect(view.state.lifted).toBe("vlad");
  expect(view.announced.at(-1)).toBe("sun 1 won't do: sunrise is fatal.");
});

test("a swap is refused when the other patient can't take the bed left behind", () => {
  view.api.movePatient("rex", "sun-1");
  view.api.movePatient("vlad", "crypt-2");
  expect(view.api.movePatient("vlad", "sun-1")).toBe(false);
  expect(view.api.movePatient("rex", "crypt-2")).toBe(false);
  expect(view.state.value).toEqual({ "sun-1": "rex", "crypt-2": "vlad" });
});

test.each(["Escape", "Tab"])("%s puts a lifted patient back", async (key) => {
  await view.keys("Tab", "Space", "ArrowDown", key);
  expect(view.state.lifted).toBeNull();
  expect(view.state.value).toEqual(options.defaultValue);
});

test("pressing a bed drops the patient who is already lifted", async () => {
  await view.keys("Tab", "Space");
  await view.click(bed("sun-2"));
  expect(view.state.value["sun-2"]).toBe("vlad");
  expect(onOpenPatient).not.toHaveBeenCalled();
});

test("renders on the server and follows the reading direction", async () => {
  expect(checkServer(wardMap, options, markup)).toContain('role="grid"');
  await checkDirection(wardMap, options, markup);
});
