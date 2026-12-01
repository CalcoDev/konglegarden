// Change these values to retime the homepage intro (all durations in milliseconds).
const TIMING = {
  startDelay: 300,
  letterDuration: 900,
  pauseBetweenGroups: 450,
  pauseAfterGleBeforeSides: 0,
  sideDuration: 2000,
  sideEasing: "cubic-bezier(0.5, 1, 0.89, 1)",
  pauseBeforeSwap: 500,
  swapDuration: 1200,
  pauseBeforeReveal: 250,
  revealDuration: 750,
  navbarDuration: 900,
  pauseAfterRevealBeforeG: 450,
  gFadeDuration: 700,
  gFallDuration: 2000,
  gGravity: 950,
  gSideImpulse: 240,
  gUpwardImpulse: 200,
  gSpinImpulse: 560,
  glowMaskInterval: 450,
  fadeEasing: "ease-in-out",
  slideEasing: "cubic-bezier(.22, 1, .36, 1)",
} as const;

const root = document.documentElement;
const glow = document.querySelector<HTMLElement>("[data-six-glow]");
const masks = [glow?.dataset.mask1, glow?.dataset.mask2, glow?.dataset.mask3];

if (
  glow &&
  masks.every(Boolean) &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  let maskIndex = 0;
  window.setInterval(() => {
    maskIndex = (maskIndex + 1) % masks.length;
    glow.style.setProperty("--glow-mask", `url("${masks[maskIndex]}")`);
  }, TIMING.glowMaskInterval);
}

function dropG(glyph: HTMLElement) {
  const bounds = glyph.getBoundingClientRect();
  const falling = glyph.cloneNode(true) as HTMLElement;
  falling.removeAttribute("data-base");
  falling.style.cssText = `position:fixed;left:${bounds.left}px;top:${bounds.top}px;width:${bounds.width}px;height:${bounds.height}px;z-index:100;pointer-events:none;image-rendering:pixelated;transform-origin:center;`;
  document.body.append(falling);
  glyph.style.opacity = "0";

  const side = Math.random() < 0.5 ? -1 : 1;
  let vx = side * (TIMING.gSideImpulse * (0.6 + Math.random() * 0.8));
  let vy = -TIMING.gUpwardImpulse * (0.7 + Math.random() * 0.6);
  const spin = side * TIMING.gSpinImpulse * (0.5 + Math.random());
  let x = 0;
  let y = 0;
  let angle = 0;
  const started = performance.now();
  let previous = started;

  function frame(now: number) {
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    vy += TIMING.gGravity * dt;
    x += vx * dt;
    y += vy * dt;
    angle += spin * dt;
    falling.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
    if (now - started < TIMING.gFallDuration) requestAnimationFrame(frame);
    else falling.remove();
  }
  requestAnimationFrame(frame);
}

if (root.dataset.homeIntro === "pending") {
  const letters = [
    ...document.querySelectorAll<HTMLElement>("[data-intro-letter]"),
  ];
  const left = document.querySelector<HTMLElement>("[data-intro-side='left']");
  const right = document.querySelector<HTMLElement>(
    "[data-intro-side='right']",
  );
  const revealElements = [
    ...document.querySelectorAll<HTMLElement>("[data-intro-reveal]"),
  ];
  const animations: Animation[] = [];
  const sideAnimations: Animation[] = [];
  const gAnimations: Animation[] = [];

  if (letters.length === 6 && left && right) {
    console.log("[Kongle intro] playing");

    const secondGroupStart =
      TIMING.startDelay + TIMING.letterDuration + TIMING.pauseBetweenGroups;

    window.setTimeout(
      () => console.log("[Kongle intro] letters: kon"),
      TIMING.startDelay,
    );
    window.setTimeout(
      () => console.log("[Kongle intro] letters: gle"),
      secondGroupStart,
    );

    letters.forEach((letter, index) => {
      const delay = index < 3 ? TIMING.startDelay : secondGroupStart;
      animations.push(
        letter.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: TIMING.letterDuration,
          delay,
          easing: TIMING.fadeEasing,
          fill: "both",
        }),
      );
    });

    const gleFadeEnd = secondGroupStart + TIMING.letterDuration;
    const sidesStart = gleFadeEnd + TIMING.pauseAfterGleBeforeSides;

    window.setTimeout(
      () => console.log("[Kongle intro] gle fade complete"),
      gleFadeEnd,
    );
    window.setTimeout(() => console.log("[Kongle intro] sides"), sidesStart);

    for (const [side, from] of [
      [left, "translateX(-70%)"],
      [right, "translateX(70%)"],
    ] as const) {
      sideAnimations.push(
        side.animate(
          [
            { opacity: 0, transform: from },
            { opacity: 1, transform: "translateX(0)" },
          ],
          {
            duration: TIMING.sideDuration,
            delay: sidesStart,
            easing: TIMING.sideEasing,
            fill: "both",
          },
        ),
      );
    }

    const swapStart = sidesStart + TIMING.pauseBeforeSwap;
    window.setTimeout(
      () => console.log("[Kongle intro] o swapping"),
      swapStart,
    );
    for (const slot of document.querySelectorAll<HTMLElement>(
      '[data-swap="o"]',
    )) {
      const base = slot.querySelector<HTMLElement>("[data-base]");
      const variant = slot.querySelector<HTMLElement>("[data-variant]");
      if (!base || !variant) continue;
      animations.push(
        base.animate(
          [
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0, transform: "translateY(-110%)" },
          ],
          {
            duration: TIMING.swapDuration,
            delay: swapStart,
            easing: TIMING.slideEasing,
            fill: "both",
          },
        ),
        variant.animate(
          [
            { opacity: 0, transform: "translateY(110%)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: TIMING.swapDuration,
            delay: swapStart,
            easing: TIMING.slideEasing,
            fill: "both",
          },
        ),
      );
    }

    const revealStart =
      swapStart + TIMING.swapDuration + TIMING.pauseBeforeReveal;
    window.setTimeout(
      () => console.log("[Kongle intro] revealing page"),
      revealStart,
    );
    for (const element of revealElements) {
      const isNavbar = element.id === "site-header";
      animations.push(
        element.animate(
          isNavbar
            ? [
                { opacity: 0, transform: "translateY(-100%)" },
                { opacity: 1, transform: "translateY(0)" },
              ]
            : [
                { opacity: 0, transform: "translateY(18px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
          {
            duration: isNavbar ? TIMING.navbarDuration : TIMING.revealDuration,
            delay: revealStart,
            easing: TIMING.slideEasing,
            fill: "both",
          },
        ),
      );
    }

    const revealEnd =
      revealStart + Math.max(TIMING.revealDuration, TIMING.navbarDuration);
    const sideEnd = sidesStart + TIMING.sideDuration;
    const gStart = revealEnd + TIMING.pauseAfterRevealBeforeG;
    const gFadeEnd = gStart + TIMING.gFadeDuration;
    const gFallEnd = gStart + TIMING.gFallDuration;

    window.setTimeout(() => console.log("[Kongle intro] g falling"), gStart);
    for (const slot of document.querySelectorAll<HTMLElement>(
      '[data-swap="g"]',
    )) {
      const base = slot.querySelector<HTMLElement>("[data-base]");
      const variant = slot.querySelector<HTMLElement>("[data-variant]");
      if (!base || !variant) continue;
      window.setTimeout(() => dropG(base), gStart);
      gAnimations.push(
        variant.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: TIMING.gFadeDuration,
          delay: gStart,
          easing: TIMING.fadeEasing,
          fill: "both",
        }),
      );
    }

    window.setTimeout(() => {
      root.removeAttribute("data-home-intro");
      animations.forEach((animation) => animation.cancel());
      console.log("[Kongle intro] page visible");
    }, revealEnd + 50);
    window.setTimeout(
      () => {
        sideAnimations.forEach((animation) => animation.cancel());
        console.log("[Kongle intro] sides complete");
      },
      Math.max(sideEnd, revealEnd) + 60,
    );
    window.setTimeout(() => {
      root.removeAttribute("data-g-phase");
      gAnimations.forEach((animation) => animation.cancel());
      console.log("[Kongle intro] 6 glowing");
    }, gFadeEnd + 50);
    window.setTimeout(
      () => console.log("[Kongle intro] complete"),
      Math.max(sideEnd, gFallEnd, revealEnd) + 80,
    );
  } else {
    root.removeAttribute("data-home-intro");
    root.removeAttribute("data-g-phase");
    console.warn("[Kongle intro] skipped: missing logo letters or side images");
  }
} else if (
  root.dataset.animateHome === "true" &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  console.warn("[Kongle intro] skipped: intro state missing");
}
