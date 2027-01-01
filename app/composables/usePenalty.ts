import type { Ref } from "vue";

// Long enough to see the ball come back off the target before the page opens
const openAfterMs = 1000;

// Runs the shot on the 404 page: the ball flies to a target, bounces back, then its page opens
// goalSound "cheer" swaps the chime for a crowd shouting "goool"
export function usePenalty(
  root: Readonly<Ref<HTMLElement | null>>,
  goalSound: "chime" | "cheer" = "chime",
) {
  const hitTarget = ref<string>();
  const netHit = shallowRef<NetHit>();
  const isShooting = ref(false);
  const { play, prepareCheer } = useSound();

  let frame = 0;
  let openTimer: ReturnType<typeof setTimeout> | undefined;
  let cheerTimer: ReturnType<typeof setTimeout> | undefined;
  let cheer: ReturnType<typeof prepareCheer> | undefined;

  const find = (name: string) =>
    root.value?.querySelector<HTMLElement>(`[${name}]`);

  // New tabs and other mouse buttons just follow the link
  function isPlainClick(event: MouseEvent) {
    return (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    );
  }

  function shoot(event: MouseEvent, to: string) {
    if (!isPlainClick(event) || prefersReducedMotion()) return;
    const ball = find("data-ball");
    const pattern = find("data-ball-pattern");
    const shadow = find("data-ball-shadow");
    const netBox = find("data-net")?.getBoundingClientRect();
    const disc = (event.currentTarget as HTMLElement)
      .querySelector("[data-disc]")
      ?.getBoundingClientRect();
    if (!ball || !pattern || !shadow || !netBox || !disc) return;

    event.preventDefault();
    // One shot at a time
    if (isShooting.value) return;
    isShooting.value = true;

    const box = ball.getBoundingClientRect();
    const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    const target = {
      x: disc.left + disc.width / 2,
      y: disc.top + disc.height / 2,
    };
    const shot = createPenaltyShot({
      size: box.width,
      targetX: target.x - center.x,
      targetY: target.y - center.y,
      groundY: netBox.bottom - box.height / 4 - center.y,
    });
    const hitAt = {
      x: (target.x - netBox.left) / netBox.width,
      y: (target.y - netBox.top) / netBox.height,
    };

    function onHit() {
      hitTarget.value = to;
      play("net", 1);
      if (goalSound === "cheer") void cheer?.();
      else play("goal");
      openTimer = setTimeout(() => navigateTo(to), openAfterMs);
    }

    let lastPose = shot.pose();
    function draw(progress: number) {
      const pose = blendPoses(lastPose, shot.pose(), progress);
      const { x, y, ground, scale, height, angle, squash, net, sides } = pose;
      ball!.style.translate = `${x}px ${y}px`;
      ball!.style.scale = `${scale * (1 + squash)} ${scale * (1 - squash)}`;
      pattern!.style.rotate = `${angle}rad`;
      // The shadow stays on the grass, wider and fainter the higher the ball is
      shadow!.style.translate = `${x}px ${ground - box.height * 0.5 * (1 - scale)}px`;
      shadow!.style.scale = String(scale * (1 + height * 0.08));
      shadow!.style.opacity = String(0.4 / (1 + height * 0.8));
      if (net) netHit.value = { ...hitAt, pull: net, sides };
    }

    function step() {
      lastPose = shot.pose();
      if (shot.step()) onHit();
    }

    const clock = createPhysicsClock();
    function animate(time: number) {
      draw(clock.advance(time, step));
      if (!shot.isStill()) frame = requestAnimationFrame(animate);
    }

    play("kick", 0.8);
    frame = requestAnimationFrame(animate);
  }

  // Made once the page has settled, so it's ready for the first shot
  onMounted(() => {
    if (goalSound !== "cheer" || prefersReducedMotion()) return;
    cheerTimer = setTimeout(
      () =>
        (cheer = prepareCheer(async ({ sampleRate }) => {
          const { makeCheer } = await import("~/utils/cheer");
          return makeCheer(sampleRate);
        })),
      500,
    );
  });

  onBeforeUnmount(() => {
    clearTimeout(cheerTimer);
    cancelAnimationFrame(frame);
    clearTimeout(openTimer);
  });

  return { hitTarget, netHit, shoot };
}
