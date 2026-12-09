"use client";

import { useEffect } from "react";

/* Screen walkthrough and storyboard dialogs for the OPD Saathi case study.
   The markup lives in OpdSaathiContent.tsx; this only wires up behaviour. */

const EXPLANATIONS: [string, string][] = [
  ["A calm first moment.", "The OPD Saathi mark and one line on what the app does, shown while the app loads."],
  ["Language before anything else.", "Hindi is pre-selected and seven languages are one tap away, before the app asks the patient to type anything."],
  ["One field to start.", "Only a mobile number, with +91 fixed and the platform number pad opened automatically. No password to remember."],
  ["Let the phone fill the code.", "Six boxes with one-time-code autofill from SMS on both iOS and Android, and a visible resend timer."],
  ["Start with the next useful action.", "Today’s token and the live queue sit at the top. Booking, visits, records and nearby hospitals are one tap away."],
  ["Hospital, department and date together.", "The chosen hospital stays visible with distance and OPD hours, departments are large chips and dates are a single row."],
  ["Book for family too.", "Patients can book for themselves or a family member, add an optional reason and ask for wheelchair or counter help."],
  ["Check before you commit.", "Every choice is shown with an Edit link, together with the OPD fee and the ID to bring."],
  ["Make the token unmissable.", "A large token number with the reach-by time and expected wait, plus Track live queue and Share with family."],
  ["Explain the wait.", "Now serving, people ahead and the estimated time sit together, with an alert when three people are left."],
  ["Check in without another line.", "A QR code for the counter, a fallback for patients without a phone, and where to go next."],
  ["Impossible to miss.", "A full-screen alert with the room and doctor, and a Need 5 more minutes option for patients who stepped away."],
  ["Keep the paper parchi familiar.", "A photo of the prescription, read back in simple Hindi, followed by the next stops: lab, medicines and follow-up."],
  ["Visit documents in one place.", "Prescriptions and reports in one list, searchable and filtered by type."],
  ["Family, language and privacy.", "Family members, language, notifications, saved hospitals and privacy settings, with log out kept apart."],
];

const MODAL_CLASS = "oc-modal-open";

export default function OpdSaathiInteractions() {
  useEffect(() => {
    const ac = new AbortController();
    const on = <K extends keyof HTMLElementEventMap>(
      el: Element | null | undefined,
      type: K,
      fn: (e: HTMLElementEventMap[K]) => void,
    ) => el?.addEventListener(type, fn as EventListener, { signal: ac.signal });

    /* ---------- iOS / Android platform toggle ---------- */
    document.querySelectorAll<HTMLElement>("[data-set-platform]").forEach((btn) =>
      on(btn, "click", () => {
        const section = btn.closest<HTMLElement>("section");
        if (!section) return;
        section.dataset.platform = btn.dataset.setPlatform;
        section.querySelectorAll<HTMLElement>("[data-set-platform]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
      }),
    );

    /* ---------- Screen walkthrough dialog ---------- */
    const dialog = document.getElementById("screen-dialog") as HTMLDialogElement | null;
    if (dialog) {
      const stage = dialog.querySelector<HTMLElement>(".oc-dialog-device")!;
      const label = dialog.querySelector<HTMLElement>(".oc-dialog-counter")!;
      const title = dialog.querySelector<HTMLElement>(".oc-dialog-screen-name")!;
      const description = dialog.querySelector<HTMLElement>(".oc-dialog-screen-description")!;
      const dialogTitle = dialog.querySelector<HTMLElement>(".oc-dialog-title");
      const next = dialog.querySelector<HTMLButtonElement>("[data-next]")!;
      const previous = dialog.querySelector<HTMLButtonElement>("[data-previous]")!;
      const tilesFor = (w: boolean) => [...document.querySelectorAll<HTMLElement>(`#${w ? "wireframes" : "screens"} .oc-screens > .oc-tile`)];
      let tiles = tilesFor(false);
      let last = tiles.length - 1;
      let current = 0;
      let wire = false;
      let returnFocus: HTMLElement | null = null;

      const render = (index: number) => {
        current = Math.max(0, Math.min(last, index));
        stage.classList.toggle("oc-wireframe", wire);
        const phone = tiles[current]?.querySelector(".oc-phone");
        if (phone) stage.replaceChildren(phone.cloneNode(true));
        label.textContent = `${String(current + 1).padStart(2, "0")} / ${tiles.length}`;
        title.textContent = EXPLANATIONS[current]?.[0] ?? "";
        description.textContent = EXPLANATIONS[current]?.[1] ?? "";
        if (dialogTitle) dialogTitle.textContent = wire ? "Wireframe inspection" : "Patient app walkthrough";
        previous.disabled = current === 0;
        next.textContent = current === last ? "Start again" : "Next screen";
      };
      const open = (index: number, mode: boolean, trigger: HTMLElement | null) => {
        wire = mode;
        tiles = tilesFor(wire);
        last = tiles.length - 1;
        const src = document.getElementById(wire ? "wireframes" : "screens");
        dialog.dataset.platform = src?.dataset.platform ?? "ios";
        returnFocus = trigger ?? (document.activeElement as HTMLElement | null);
        render(index);
        if (!dialog.open) {
          dialog.showModal();
          document.body.classList.add(MODAL_CLASS);
        }
      };
      const forward = () => render(current === last ? 0 : current + 1);

      on(dialog.querySelector("[data-close]"), "click", () => dialog.close());
      on(dialog, "close", () => {
        document.body.classList.remove(MODAL_CLASS);
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      });
      on(dialog, "click", (e) => {
        if (e.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
      });
      on(next, "click", forward);
      on(previous, "click", () => render(current - 1));
      document.querySelectorAll<HTMLElement>("[data-open-screen]").forEach((btn) =>
        on(btn, "click", () => open(Number(btn.dataset.openScreen), btn.closest("#wireframes") !== null, btn)),
      );
      document.querySelectorAll<HTMLElement>("[data-walkthrough]").forEach((btn) =>
        on(btn, "click", () => open(0, false, btn)),
      );
      document.querySelectorAll<HTMLElement>(".oc-phone [data-demo]").forEach((btn) =>
        on(btn, "click", () => {
          if (btn.closest("#screen-dialog")) return;
          const tile = btn.closest<HTMLElement>(".oc-tile");
          const index = tile ? Number(tile.dataset.screen) : 3;
          open(Math.min(last, index + 1), btn.closest("#wireframes") !== null, btn);
        }),
      );
      on(stage, "click", (e) => {
        if ((e.target as Element).closest("[data-demo]")) render(Math.min(last, current + 1));
      });
      on(dialog, "keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          forward();
        }
        if (e.key === "ArrowLeft" && current > 0) {
          e.preventDefault();
          render(current - 1);
        }
      });
    }

    /* ---------- Storyboard dialog ---------- */
    const story = document.getElementById("story-dialog") as HTMLDialogElement | null;
    if (story) {
      const image = story.querySelector("img")!;
      const title = document.getElementById("story-title")!;
      const description = story.querySelector<HTMLElement>(".oc-story-description")!;
      let trigger: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("[data-story]").forEach((btn) =>
        on(btn, "click", () => {
          const figure = btn.closest("figure");
          const original = figure?.querySelector("img");
          if (!figure || !original) return;
          trigger = btn;
          image.src = original.src;
          image.alt = original.alt;
          title.textContent = `Panel ${Number(btn.dataset.story) + 1} / ${figure.querySelector("figcaption strong")?.textContent ?? ""}`;
          description.textContent = figure.querySelector("figcaption p")?.textContent ?? "";
          story.showModal();
          document.body.classList.add(MODAL_CLASS);
        }),
      );
      on(story.querySelector("[data-close-story]"), "click", () => story.close());
      on(story, "close", () => {
        document.body.classList.remove(MODAL_CLASS);
        if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      });
    }

    return () => {
      ac.abort();
      document.body.classList.remove(MODAL_CLASS);
    };
  }, []);

  return null;
}
