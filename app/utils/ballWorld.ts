import Matter from "matter-js";

const { Bodies, Body, Composite, Engine, Events, Sleeping } = Matter;

// Sizes in Figma pixels, speeds in pixels per 60 Hz frame
const radius = 24;
const frameMs = 1000 / 60;
const gravity = 0.278;
const highestKick = 190;
const squashMs = 90;

export interface Point {
  x: number;
  y: number;
}

export interface BallStage {
  width: number;
  height: number;
  // Center of the ball on its kick-off spot
  kickOffX: number;
  phone: boolean;
}

const desktop = {
  zone: 72,
  popHeight: [96, 120],
  popDrift: 1.4,
  goal: { width: 96, height: 108, post: 6, tube: 3, roof: 40 },
} as const;

const phone = {
  zone: 56,
  popHeight: [80, 100],
  popDrift: 0.8,
  goal: { width: 80, height: 90, post: 4, tube: 2, roof: 34 },
} as const;

const random = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

// Full power suits the run-up: 9 over a phone's 224px, 16 over a desktop's 547px
const fullPower = (runUp: number) =>
  clamp(9 + (7 * (runUp - 224)) / (547 - 224), 6, 16);

// The footer ball, its floor, walls and goal frame
export function createBallWorld(stage: BallStage) {
  const { width, height } = stage;
  const { zone, popHeight, popDrift, goal } = stage.phone ? phone : desktop;
  const goalX = width - goal.width;
  const barY = height - goal.height + 3;
  const power = fullPower(goalX + goal.post / 2 - stage.kickOffX);

  const engine = Engine.create({ enableSleeping: true });
  const solid = { isStatic: true, restitution: 0.6, friction: 0.02 };
  const backTop = { x: goalX + goal.roof, y: barY };
  const backBottom = { x: goalX + goal.width - 3, y: height - 1 };
  const backSlope = {
    x: backBottom.x - backTop.x,
    y: backBottom.y - backTop.y,
  };

  const ball = Bodies.circle(stage.kickOffX, height - radius, radius, {
    restitution: 0.6,
    friction: 0.03,
    frictionAir: 0.004,
    density: 0.002,
    sleepThreshold: 40,
  });

  Composite.add(engine.world, [
    // Floor, left wall, right wall, ceiling
    Bodies.rectangle(width / 2, height + 50, width + 400, 100, {
      ...solid,
      friction: 0.08,
    }),
    Bodies.rectangle(-50, height / 2, 100, height * 3, solid),
    Bodies.rectangle(width + 50, height / 2, 100, height * 3, solid),
    Bodies.rectangle(width / 2, -50, width + 400, 100, solid),
    // Crossbar, roof, and the slanted tube at the back
    Bodies.circle(goalX + goal.post / 2, barY, goal.tube + 2, solid),
    Bodies.rectangle(
      goalX + (goal.post / 2 + goal.roof) / 2,
      barY,
      goal.roof - goal.post / 2,
      goal.tube + 2,
      { ...solid, restitution: 0.4 },
    ),
    Bodies.circle(backTop.x, backTop.y, goal.tube + 1, solid),
    Bodies.rectangle(
      (backTop.x + backBottom.x) / 2,
      (backTop.y + backBottom.y) / 2,
      Math.hypot(backSlope.x, backSlope.y),
      goal.tube + 1,
      {
        ...solid,
        angle: Math.atan2(backSlope.y, backSlope.x),
        restitution: 0.2,
      },
    ),
    ball,
  ]);

  const onFloor = () => ball.position.y > height - radius - 1.5;

  // 1 right at contact, 0 when the ball is round again
  let squash = 0;
  let firstLanding = false;
  Events.on(engine, "collisionStart", () => {
    if (!firstLanding || ball.velocity.y < 2) return;
    if (ball.position.y < height - radius - 3) return;
    squash = 1;
    firstLanding = false;
  });

  // "pop" on the middle of the ball, "kick" around it, nothing farther out
  function kickZone({ x, y }: Point) {
    const dx = x - ball.position.x;
    const distance = Math.hypot(dx, y - ball.position.y);
    if (distance > radius + zone) return;
    return distance <= radius && Math.abs(dx) < radius * 0.35 ? "pop" : "kick";
  }

  function kickVelocity(point: Point) {
    if (kickZone(point) === "pop") {
      const [lowest, highest] = popHeight;
      return {
        x: random(0, popDrift),
        y: -Math.sqrt(2 * gravity * random(lowest, highest)),
      };
    }

    const dx = point.x - ball.position.x;
    const dy = point.y - ball.position.y;
    const middle = radius * 0.35;
    const reach = (Math.hypot(dx, dy) - middle) / (radius + zone - middle);
    const speed = power * (1 - 0.7 * clamp(reach, 0, 1)) * random(0.95, 1.05);
    // Low on the ball chips it, high drives it along the floor
    const degrees = 32 + 22 * clamp(dy / radius, -1, 1) + random(-3, 3);
    const angle = (degrees * Math.PI) / 180;
    return {
      x: (dx < 0 ? 1 : -1) * speed * Math.cos(angle),
      y: -Math.min(
        speed * Math.sin(angle),
        Math.sqrt(2 * gravity * highestKick),
      ),
    };
  }

  // False when the click is too far away to count
  function kick(point: Point) {
    if (!kickZone(point)) return false;
    const velocity = kickVelocity(point);
    if (onFloor()) squash = 1;
    firstLanding = true;
    Sleeping.set(ball, false);
    Body.setVelocity(ball, velocity);
    Body.setAngularVelocity(ball, (velocity.x / radius) * 0.25);
    return true;
  }

  function rollOnFloor() {
    const { x, y } = ball.velocity;
    // Grass slows the roll until it stops
    if (Math.abs(y) < 0.6)
      Body.setVelocity(ball, { x: Math.abs(x) < 0.05 ? 0 : x * 0.975, y });
    // Skids first, then friction brings it up to a true roll
    const skid = ball.velocity.x / radius - ball.angularVelocity;
    Body.setAngularVelocity(ball, ball.angularVelocity + skid * 0.08);
  }

  // One 60 Hz frame, in three smaller steps so fast shots can't pass the posts
  function step() {
    for (let i = 0; i < 3; i++) Engine.update(engine, frameMs / 3);
    if (onFloor()) rollOnFloor();
    // Faster spins would make the patches flicker
    Body.setAngularVelocity(ball, clamp(ball.angularVelocity, -0.3, 0.3));
    squash = Math.max(0, squash - frameMs / squashMs);
  }

  // What gets drawn; the squash is 5% at its flattest
  const pose = () => ({
    x: ball.position.x,
    y: ball.position.y,
    angle: ball.angle,
    squash: Math.sin(squash * Math.PI) * 0.05,
  });

  return {
    ball,
    pose,
    kick,
    kickZone,
    step,
    isStill: () => ball.isSleeping && squash === 0,
  };
}
