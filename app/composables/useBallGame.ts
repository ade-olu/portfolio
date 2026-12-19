import type { Ref } from "vue";
import type { createBallWorld } from "~/utils/ballWorld";

type Target = Readonly<Ref<HTMLElement | null>>;

const ballSize = 48;
const frameMs = 1000 / 60;

// Runs the footer ball: loads the physics near the footer, then moves the ball after each kick
export function useBallGame(
  elements: { stage: Target; ball: Target; pattern: Target },
  onKick: () => void,
) {
  const { stage, ball, pattern } = elements;
  const zone = ref<"pop" | "kick">();
  const label = useCursorLabel(() => ({
    text: zone.value === "pop" ? "Pop" : "Kick",
    surface: "footer",
  }));
  const paused = useOffscreenPause(stage);

  let createWorld: typeof createBallWorld | undefined;
  let world: ReturnType<typeof createBallWorld> | undefined;
  let kickOff = { x: 0, y: 0 };
  // Screen pixels per Figma pixel, for browsers with a larger base font
  let scale = 1;
  let pointer: PointerEvent | undefined;
  let frame = 0;
  let lastTime = 0;
  let unplayedMs = 0;
  // The ball before the latest physics step
  let lastPose: ReturnType<ReturnType<typeof createBallWorld>["pose"]>;
  let nearby: IntersectionObserver | undefined;
  let resize: ResizeObserver | undefined;

  function buildWorld() {
    if (!createWorld || !stage.value || !ball.value) return;
    stop();
    // Measured without its moves, so this is always the kick-off spot
    ball.value.removeAttribute("style");
    pattern.value?.removeAttribute("style");
    const stageBox = stage.value.getBoundingClientRect();
    const ballBox = ball.value.getBoundingClientRect();
    scale = ballBox.width / ballSize;
    kickOff = {
      x: (ballBox.left - stageBox.left) / scale + ballSize / 2,
      y: (ballBox.top - stageBox.top) / scale + ballSize / 2,
    };
    world = createWorld({
      width: stageBox.width / scale,
      height: stageBox.height / scale,
      kickOffX: kickOff.x,
      phone: !matchMedia("(min-width: 48rem)").matches,
    });
  }

  // Screen frames rarely line up with physics steps, so draw part of the way between two
  function draw(progress: number) {
    if (!world || !ball.value || !pattern.value) return;
    const pose = world.pose();
    const between = (key: keyof typeof pose) =>
      lastPose[key] + (pose[key] - lastPose[key]) * progress;
    const x = (between("x") - kickOff.x) * scale;
    const y = (between("y") - kickOff.y) * scale;
    const squash = between("squash");
    ball.value.style.translate = `${x}px ${y}px`;
    ball.value.style.scale = `${1 + squash} ${1 - squash}`;
    pattern.value.style.rotate = `${between("angle")}rad`;
  }

  function play(time: number) {
    if (!world) return;
    // A slow frame catches up, a long pause doesn't
    unplayedMs += Math.min(64, time - (lastTime || time));
    lastTime = time;
    for (; unplayedMs >= frameMs; unplayedMs -= frameMs) {
      lastPose = world.pose();
      world.step();
    }
    const isStill = world.isStill();
    draw(isStill ? 1 : unplayedMs / frameMs);
    updateZone();
    if (isStill) stop();
    else frame = requestAnimationFrame(play);
  }

  function start() {
    if (!world || frame || paused.value) return;
    lastPose = world.pose();
    frame = requestAnimationFrame(play);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    unplayedMs = 0;
  }

  function stagePoint({ clientX, clientY }: MouseEvent) {
    const box = stage.value!.getBoundingClientRect();
    return {
      x: (clientX - box.left) / scale,
      y: (clientY - box.top) / scale,
    };
  }

  // The ball can roll away from a still cursor, so this also runs every frame
  function updateZone() {
    zone.value = pointer && world?.kickZone(stagePoint(pointer));
    if (pointer && zone.value) label.move(pointer);
    else label.hide();
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointer = event;
    updateZone();
  }

  function onPointerLeave() {
    pointer = undefined;
    updateZone();
  }

  function onClick(event: MouseEvent) {
    if (!world) return;
    // Enter and Space click without a position: pop it up
    const point = event.detail === 0 ? world.ball.position : stagePoint(event);
    if (!world.kickZone(point)) return;
    onKick();
    if (prefersReducedMotion()) return;
    world.kick(point);
    start();
  }

  async function load() {
    ({ createBallWorld: createWorld } = await import("~/utils/ballWorld"));
    if (!stage.value) return;
    let width = 0;
    // Also runs once right away; phones change height while scrolling, so only width counts
    resize = new ResizeObserver(([entry]) => {
      if (!entry || entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      buildWorld();
    });
    resize.observe(stage.value);
  }

  onMounted(() => {
    nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        nearby?.disconnect();
        void load();
      },
      { rootMargin: "600px" },
    );
    if (stage.value) nearby.observe(stage.value);
  });

  watch(paused, (isPaused) => {
    if (isPaused) stop();
    else if (world && !world.isStill()) start();
  });

  onBeforeUnmount(() => {
    stop();
    nearby?.disconnect();
    resize?.disconnect();
  });

  return { zone, onClick, onPointerMove, onPointerLeave };
}
