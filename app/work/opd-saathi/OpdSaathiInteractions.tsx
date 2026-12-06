"use client";

import { useEffect } from "react";

/* Screen walkthrough and storyboard dialogs for the OPD Saathi case study.
   The markup lives in OpdSaathiContent.tsx; this only wires up behaviour. */

const EXPLANATIONS: [string, string][] = [
  ["Start with the next useful action.", "The home screen keeps booking and the active visit close together, so patients can begin or continue without searching through menus."],
  ["Choose a hospital with confidence.", "A focused hospital list lets patients choose a facility before selecting the department and planning their arrival."],
  ["Keep booking short and clear.", "Patient, department and arrival-window details appear in one place. The reason for visiting is optional and the arrival window is separated from the consultation time."],
  ["Make the next step visible.", "A confirmed token keeps the visit reference and arrival details together, with a clear check-in action for the hospital."],
  ["Offer an assisted path.", "QR check-in is supported by a visit-code alternative and a visible registration-desk option for people who need help."],
  ["Explain the wait.", "The current token, patient token and estimated wait are presented together, with room guidance and a reminder that estimates can change."],
  ["Keep the paper parchi familiar.", "Patients can save a photo for reference while bringing the original paper parchi to the hospital."],
  ["Connect the steps of a visit.", "Registration, consultation, prescribed tests and pharmacy guidance sit in one journey, making progress easier to understand."],
  ["Guide the next stop.", "Verified room and counter information helps patients find the lab or pharmacy when their paper parchi directs them there."],
  ["Keep visit documents together.", "Prescription copies and previous visits have a dedicated place, with reports shown only when the hospital provides them."],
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
      const tiles = [...document.querySelectorAll<HTMLElement>("#screens .oc-screens > .oc-tile")];
      const last = tiles.length - 1;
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
