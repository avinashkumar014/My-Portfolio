import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";

type Axis = "x" | "z";
type GameStatus = "ready" | "playing" | "over";

type Block = {
  x: number;
  z: number;
  width: number;
  depth: number;
  color: number;
};

type GameState = {
  blocks: Block[];
  axis: Axis;
  position: number;
  direction: number;
  speed: number;
  status: GameStatus;
  score: number;
  lastFrame: number;
};

const palette = [
  { top: "#a99af0", x: "#8272ca", z: "#6d60ae" },
  { top: "#79b8f5", x: "#5287c5", z: "#3d6ba8" },
  { top: "#f7eafd", x: "#d0badf", z: "#b99fcf" },
  { top: "#a8ddd5", x: "#76b6ad", z: "#609a94" },
  { top: "#f2cb8c", x: "#c89d60", z: "#aa8049" },
];

const initialBlock: Block = { x: 0, z: 0, width: 156, depth: 116, color: 0 };
const movementLimit = 232;
const blockHeight = 24;
const baseY = 302;

function createGameState(status: GameStatus = "ready"): GameState {
  return {
    blocks: [{ ...initialBlock }],
    axis: "x",
    position: status === "playing" ? -120 : -movementLimit,
    direction: 1,
    speed: 210,
    status,
    score: 0,
    lastFrame: 0,
  };
}

function drawPolygon(
  context: CanvasRenderingContext2D,
  points: Array<{ x: number; y: number }>,
  color: string,
) {
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  for (let index = 1; index < points.length; index += 1) {
    context.lineTo(points[index].x, points[index].y);
  }
  context.closePath();
  context.fillStyle = color;
  context.fill();
  context.strokeStyle = "rgba(255,255,255,0.14)";
  context.lineWidth = 1;
  context.stroke();
}

function drawBlock(
  context: CanvasRenderingContext2D,
  block: Block,
  layer: number,
  axis?: Axis,
  position = 0,
) {
  const centerX = axis === "x" ? position : block.x;
  const centerZ = axis === "z" ? position : block.z;
  const centerY = baseY - layer * blockHeight;
  const project = (x: number, z: number) => ({
    x: 380 + (x - z) * 0.7,
    y: centerY - (x + z) * 0.35,
  });

  const top = [
    project(centerX - block.width / 2, centerZ - block.depth / 2),
    project(centerX + block.width / 2, centerZ - block.depth / 2),
    project(centerX + block.width / 2, centerZ + block.depth / 2),
    project(centerX - block.width / 2, centerZ + block.depth / 2),
  ];
  const colors = palette[block.color % palette.length];
  const down = (point: { x: number; y: number }) => ({ x: point.x, y: point.y + blockHeight });

  drawPolygon(context, [top[0], top[1], down(top[1]), down(top[0])], colors.x);
  drawPolygon(context, [top[0], top[3], down(top[3]), down(top[0])], colors.z);
  drawPolygon(context, top, colors.top);
}

export default function StackingGame() {
  const shellRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState>(createGameState());
  const drawRef = useRef<() => void>(() => {});
  const [display, setDisplay] = useState({ status: "ready" as GameStatus, score: 0, best: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    const shell = shellRef.current;
    if (!shell) return;

    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else {
        if (document.fullscreenElement) await document.exitFullscreen();
        await shell.requestFullscreen();
      }
    } catch (error) {
      console.error("Could not toggle fullscreen for the tower game.", error);
    }
  };

  const startGame = useCallback(() => {
    const game = createGameState("playing");
    game.lastFrame = performance.now();
    gameRef.current = game;
    setDisplay((current) => ({ ...current, status: "playing", score: 0 }));
    stageRef.current?.focus();
  }, []);

  const placeBlock = useCallback(() => {
    const game = gameRef.current;
    if (game.status !== "playing") return;

    const previous = game.blocks[game.blocks.length - 1];
    const anchor = game.axis === "x" ? previous.x : previous.z;
    const size = game.axis === "x" ? previous.width : previous.depth;
    const offset = game.position - anchor;
    const overlap = size - Math.abs(offset);

    if (overlap < 12) {
      game.status = "over";
      setDisplay((current) => ({ ...current, status: "over" }));
      return;
    }

    const nextBlock: Block = {
      ...previous,
      color: game.blocks.length % palette.length,
    };

    if (game.axis === "x") {
      nextBlock.x = anchor + offset / 2;
      nextBlock.width = overlap;
    } else {
      nextBlock.z = anchor + offset / 2;
      nextBlock.depth = overlap;
    }

    game.blocks.push(nextBlock);
    game.axis = game.axis === "x" ? "z" : "x";
    game.position = -movementLimit;
    game.direction = 1;
    game.speed = Math.min(game.speed + 16, 410);
    game.score += 1;
    game.lastFrame = performance.now();
    setDisplay((current) => ({
      status: "playing",
      score: game.score,
      best: Math.max(current.best, game.score),
    }));
  }, []);

  const handleStageKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      placeBlock();
    }
  };

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === shellRef.current);
    };
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !stage || !context) {
      console.error("Could not initialize the tower game canvas.");
      return;
    }

    const draw = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;

      const game = gameRef.current;
      let sceneTop = 0;
      let sceneBottom = 520;
      game.blocks.forEach((block, index) => {
        const centerY = baseY - index * blockHeight - (block.x + block.z) * 0.35;
        const verticalRadius = (block.width + block.depth) * 0.175;
        sceneTop = Math.min(sceneTop, centerY - verticalRadius);
        sceneBottom = Math.max(sceneBottom, centerY + verticalRadius + blockHeight);
      });

      if (game.status === "playing") {
        const top = game.blocks[game.blocks.length - 1];
        const fixedCoordinate = game.axis === "x" ? top.z : top.x;
        const centerY = baseY - game.blocks.length * blockHeight;
        const verticalRadius = (top.width + top.depth) * 0.175;
        sceneTop = Math.min(
          sceneTop,
          centerY - (movementLimit + fixedCoordinate) * 0.35 - verticalRadius,
        );
        sceneBottom = Math.max(
          sceneBottom,
          centerY + (movementLimit - fixedCoordinate) * 0.35 + verticalRadius + blockHeight,
        );
      }

      const ratio = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      const sceneHeight = sceneBottom - sceneTop;
      const scale = Math.min(width / 760, height / sceneHeight);
      const offsetX = (width - scale * 760) / 2;
      const offsetY = (height - scale * sceneHeight) / 2 - sceneTop * scale;
      context.setTransform(scale * ratio, 0, 0, scale * ratio, offsetX * ratio, offsetY * ratio);

      const shadow = context.createRadialGradient(380, 370, 18, 380, 370, 190);
      shadow.addColorStop(0, "rgba(99, 108, 189, 0.16)");
      shadow.addColorStop(1, "rgba(99, 108, 189, 0)");
      context.fillStyle = shadow;
      context.fillRect(130, 180, 500, 300);

      game.blocks.forEach((block, index) => drawBlock(context, block, index));

      if (game.status === "playing") {
        const top = game.blocks[game.blocks.length - 1];
        drawBlock(context, top, game.blocks.length, game.axis, game.position);
      }
    };

    drawRef.current = draw;
    const observer = new ResizeObserver(draw);
    observer.observe(stage);
    draw();

    return () => {
      observer.disconnect();
      drawRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (display.status !== "playing") {
      drawRef.current();
      return;
    }

    let frameId = 0;
    const animate = (timestamp: number) => {
      const game = gameRef.current;
      if (game.status !== "playing") {
        drawRef.current();
        return;
      }

      const elapsed = Math.min((timestamp - game.lastFrame) / 1000, 0.04);
      game.lastFrame = timestamp;
      game.position += game.direction * game.speed * elapsed;

      if (game.position >= movementLimit || game.position <= -movementLimit) {
        game.position = Math.max(-movementLimit, Math.min(movementLimit, game.position));
        game.direction *= -1;
      }

      drawRef.current();
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [display.status]);

  return (
    <section className="section-padding stack-game-section">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-primary">Take a break</p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Stack the <span className="text-gradient">Tower</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Place each moving block and build the tallest tower you can.
          </p>
        </div>

        <div ref={shellRef} className="stack-game-shell">
          <div className="stack-game-toolbar">
            <span className="stack-game-label"><i /> STACK / 001</span>
            <div className="stack-game-toolbar-actions">
              <div className="stack-game-scoreboard" aria-live="polite">
                <span>SCORE <strong>{display.score}</strong></span>
                <span>BEST <strong>{display.best}</strong></span>
              </div>
              <button
                type="button"
                className="stack-game-fullscreen"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              </button>
            </div>
          </div>

          <div className="stack-game-board-wrap">
            <div
              ref={stageRef}
              className="stack-game-stage"
              role="button"
              tabIndex={0}
              aria-label="Tower stacking game. Press Space or Enter to place a block."
              onClick={placeBlock}
              onKeyDown={handleStageKeyDown}
            >
              <canvas ref={canvasRef} aria-hidden="true" />
            </div>

            {display.status !== "playing" && (
              <div className="stack-game-overlay">
                <p>{display.status === "over" ? `Tower fell — score ${display.score}` : "Ready to build?"}</p>
                <button type="button" onClick={startGame}>
                  {display.status === "over" ? "Play again" : "Start game"}
                </button>
                <small>Click, tap, or press Space</small>
              </div>
            )}
          </div>

          <p className="stack-game-hint">
            {display.status === "playing"
              ? "Click, tap, or press Space to place the moving block."
              : "Each block alternates direction. Keep the tower centered to stay in the game."}
          </p>
        </div>
      </div>
    </section>
  );
}
