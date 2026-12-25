import type { Ref } from "vue";
import type { createBallWorld, Point } from "~/utils/ballWorld";

type Target = Readonly<Ref<HTMLElement | null>>;

// Same as the ball in FooterStage
const ballSizes = { desktop: 48, phone: 40 };
const frameMs = 1000 / 60;
const goalMessageMs = 1500;
// Less than this is a click on the ball, more is a drag
const dragFromPx = 5;

// Each gets how hard the ball was hit, from 0 to 1
interface BallEvents {
  onKick: (strength: number) => void;
  onGoal: (strength: number) => void;
  onFrameHit: (strength: number) => void;
}

// Runs the footer ball: loads the physics near the footer, then moves the ball after each kick
export function useBallGame(
  elements: { stage: Target; ball: Target; pattern: Target },
  { onKick, onGoal, onFrameHit }: BallEvents,
) {
  const { stage, ball, pattern } = elements;
  // What a click or drag does right now
  const action = ref<"pop" | "kick" | "throw">();
  const canReset = ref(false);
  const netBulge = shallowRef(stillNet);
  const isPhone = ref(false);
  // This visit only, shown for a moment after a goal
  const tally = reactive({ kicks: 0, goals: 0 });
  const showGoal = ref(false);
  const labels = { pop: "Pop", kick: "Kick", throw: "Throw" };
  const label = useCursorLabel(() => ({
    text: labels[action.value ?? "kick"],
    surface: "footer",
  }));
  const paused = useOffscreenPause(stage);

  let createWorld: typeof createBallWorld | undefined;
  let world: ReturnType<typeof createBallWorld> | undefined;
  let kickOff = { x: 0, y: 0 };
  let ballSize = ballSizes.desktop;
  // Screen pixels per Figma pixel, for browsers with a larger base font
  let scale = 1;
  let pointer: PointerEvent | undefined;
  // Where the mouse went down on the ball
  let pressedAt: PointerEvent | undefined;
  let isDragging = false;
  let justThrew = false;
  // Fading out on its way to another spot
  let isLeaving = false;
  let frame = 0;
  let lastTime = 0;
  let unplayedMs = 0;
  // The ball before the latest physics step
  let lastPose: ReturnType<ReturnType<typeof createBallWorld>["pose"]>;
  let goalTimer: ReturnType<typeof setTimeout> | undefined;
  let nearby: IntersectionObserver | undefined;
  let resize: ResizeObserver | undefined;

  function buildWorld() {
    if (!createWorld || !stage.value || !ball.value) return;
    stop();
    endGoal();
    isDragging = false;
    isLeaving = false;
    canReset.value = false;
    netBulge.value = stillNet;
    isPhone.value = !matchMedia("(min-width: 46.5rem)").matches;
    ballSize = isPhone.value ? ballSizes.phone : ballSizes.desktop;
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
      radius: ballSize / 2,
      kickOffX: kickOff.x,
      phone: isPhone.value,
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
    const push = between("netPush");
    if (push !== netBulge.value.push)
      netBulge.value = { push, at: world.netHitAt() };
  }

  function play(time: number) {
    if (!world) return;
    // A slow frame catches up, a long pause doesn't
    unplayedMs += Math.min(64, time - (lastTime || time));
    lastTime = time;
    for (; unplayedMs >= frameMs; unplayedMs -= frameMs) {
      lastPose = world.pose();
      if (world.step()) celebrate();
      if (world.frameHit()) onFrameHit(world.frameHit());
    }
    const isStill = world.isStill();
    draw(isStill ? 1 : unplayedMs / frameMs);
    updateAction();
    if (!isStill) {
      frame = requestAnimationFrame(play);
      return;
    }
    stop();
    canReset.value = !isLeaving && world.isOffSpot();
  }

  function celebrate() {
    tally.goals++;
    showGoal.value = true;
    onGoal(world?.strength() ?? 0);
    goalTimer = setTimeout(() => {
      showGoal.value = false;
      void respawn();
    }, goalMessageMs);
  }

  function endGoal() {
    clearTimeout(goalTimer);
    showGoal.value = false;
  }

  // Fades the ball out, moves it, then fades it back in
  async function moveUnseen(move: () => void, fadeIn: Keyframe[]) {
    const leaving = world;
    isLeaving = true;
    updateAction();
    await ball.value?.animate({ opacity: 0 }, 200).finished;
    // A resize already put a new ball on the spot
    if (!world || world !== leaving || !ball.value) return;
    isLeaving = false;
    move();
    lastPose = world.pose();
    draw(1);
    updateAction();
    ball.value.animate(fadeIn, { duration: 300, easing: "ease-in" });
  }

  // Back to the kick-off spot, dropping the last bit
  function respawn() {
    canReset.value = false;
    const opacity = [{ opacity: 0 }, { opacity: 1, offset: 0.5 }];
    const drop = [
      { opacity: 0, transform: "translateY(-1.5rem)" },
      { opacity: 1, offset: 0.5 },
      { opacity: 1, transform: "none" },
    ];
    return moveUnseen(
      () => world?.respawn(),
      prefersReducedMotion() ? opacity : drop,
    );
  }

  function resetBall() {
    ball.value?.focus({ preventScroll: true });
    void respawn();
  }

  function start() {
    if (!world || frame || paused.value) return;
    canReset.value = false;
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

  const zoneAt = (point: Point) =>
    isLeaving ? undefined : world?.kickZone(point);

  // The ball can roll away from a still cursor, so this also runs every frame
  function updateAction() {
    if (isDragging) action.value = "throw";
    else action.value = pointer && zoneAt(stagePoint(pointer));
    if (pointer && action.value) label.move(pointer);
    else label.hide();
  }

  // Touch keeps tap to kick, so the page still scrolls
  function onPointerDown(event: PointerEvent) {
    justThrew = false;
    pressedAt = undefined;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const point = stagePoint(event);
    if (prefersReducedMotion() || !world?.isOnBall(point) || !zoneAt(point))
      return;
    pressedAt = event;
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointer = event;
    if (pressedAt && !isDragging) {
      const moved = Math.hypot(
        event.clientX - pressedAt.clientX,
        event.clientY - pressedAt.clientY,
      );
      if (moved > dragFromPx) {
        isDragging = true;
        // Keeps the drag going outside the stage
        stage.value?.setPointerCapture(event.pointerId);
      }
    }
    if (isDragging) {
      world?.hold(stagePoint(event));
      start();
    }
    updateAction();
  }

  function onPointerUp() {
    pressedAt = undefined;
    if (!isDragging) return;
    isDragging = false;
    // The browser still sends a click after this
    justThrew = true;
    if (world?.release()) countKick();
    updateAction();
  }

  function onPointerLeave() {
    pointer = undefined;
    updateAction();
  }

  function countKick() {
    tally.kicks++;
    onKick(world?.strength() ?? 0);
  }

  function kickFrom(point: Point) {
    if (!world || !zoneAt(point)) return;
    world.kick(point);
    countKick();
    if (prefersReducedMotion()) finishUnseen();
    else start();
  }

  // Reduced motion: plays the kick without showing it, then shows the ball in the net
  function finishUnseen() {
    if (!world) return;
    let isGoal = false;
    for (let i = 0; i < 900 && !world.isStill(); i++)
      isGoal = world.step() || isGoal;
    if (!isGoal) return world.respawn();
    celebrate();
    const inNet = [{ opacity: 0 }, { opacity: 1 }];
    void moveUnseen(() => {}, inNet);
  }

  function onClick(event: MouseEvent) {
    if (!world || justThrew) {
      justThrew = false;
      return;
    }
    // Enter and Space click without a position: pop it up
    const isKey = event.detail === 0;
    kickFrom(isKey ? world.ball.position : stagePoint(event));
  }

  // Left and right arrows kick it that way; holding a key kicks once
  function onKeydown(event: KeyboardEvent) {
    const side = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    if (side || event.repeat) event.preventDefault();
    if (!side || event.repeat || !world) return;
    const { x, y } = world.ball.position;
    kickFrom({ x: x + side * (ballSize / 2 + 10), y: y + 4 });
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
    endGoal();
    nearby?.disconnect();
    resize?.disconnect();
  });

  return {
    action,
    canReset: readonly(canReset),
    netBulge,
    isPhone,
    tally: readonly(tally),
    showGoal: readonly(showGoal),
    resetBall,
    onClick,
    onKeydown,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerLeave,
  };
}
