import React, { useEffect, useRef, useState } from 'react';

const GRID_SIZE = 20;
const CANVAS_SIZE = 400; // Will scale via CSS
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const snakeRef = useRef(snake);
  const directionRef = useRef(direction);
  const foodRef = useRef(food);
  const gameOverRef = useRef(gameOver);
  const isPausedRef = useRef(isPaused);

  useEffect(() => { snakeRef.current = snake; }, [snake]);
  useEffect(() => { directionRef.current = direction; }, [direction]);
  useEffect(() => { foodRef.current = food; }, [food]);
  useEffect(() => { gameOverRef.current = gameOver; }, [gameOver]);
  useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !gameOverRef.current) {
        setIsPaused(p => !p);
        return;
      }

      const dir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (dir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (dir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (dir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (dir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const moveSnake = () => {
      if (gameOverRef.current || isPausedRef.current) return;

      const currentSnake = [...snakeRef.current];
      const head = { ...currentSnake[0] };
      const dir = directionRef.current;

      head.x += dir.x;
      head.y += dir.y;

      if (head.x < 0 || head.x >= CANVAS_SIZE / GRID_SIZE || head.y < 0 || head.y >= CANVAS_SIZE / GRID_SIZE) {
        setGameOver(true);
        return;
      }

      if (currentSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      currentSnake.unshift(head);

      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        onScoreChange(10);
        setFood({
          x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
          y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE))
        });
      } else {
        currentSnake.pop();
      }

      setSnake(currentSnake);
    };

    const intervalId = setInterval(moveSnake, 80); // Faster, more frantic
    return () => clearInterval(intervalId);
  }, [onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Harsh Grid
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += GRID_SIZE) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, CANVAS_SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(CANVAS_SIZE, i); ctx.stroke();
    }

    // Food (Magenta)
    ctx.fillStyle = '#FF00FF';
    ctx.fillRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    
    // Glitch artifact on food occasionally
    if (Math.random() > 0.9) {
      ctx.fillStyle = '#00FFFF';
      ctx.fillRect(food.x * GRID_SIZE - 2, food.y * GRID_SIZE + 2, GRID_SIZE, GRID_SIZE);
    }

    // Snake (Cyan)
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#FFFFFF' : '#00FFFF';
      ctx.fillRect(segment.x * GRID_SIZE, segment.y * GRID_SIZE, GRID_SIZE - 1, GRID_SIZE - 1);
    });

  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    onScoreChange(-1);
    setGameOver(false);
    setIsPaused(false);
    setFood({
      x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE))
    });
  };

  return (
    <div className="w-full flex flex-col items-center pt-8 pb-4 px-4">
      <div className="relative w-full max-w-[400px] aspect-square border-2 border-[#333333]">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="w-full h-full block bg-black"
        />
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 border-4 border-[#FF00FF] z-20">
            <h2 className="text-2xl md:text-3xl font-pixel text-[#FF00FF] mb-2 text-center glitch-text" data-text="FATAL_ERR">FATAL_ERR</h2>
            <p className="text-[#00FFFF] mb-6 text-center">ENTITY_TERMINATED</p>
            <button
              onClick={resetGame}
              className="btn-glitch px-6 py-3 font-pixel text-sm"
            >
              REBOOT_SEQ
            </button>
          </div>
        )}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 border-4 border-[#00FFFF] z-20">
            <h2 className="text-2xl md:text-3xl font-pixel text-[#00FFFF] glitch-text" data-text="HALTED">HALTED</h2>
          </div>
        )}
      </div>
      <div className="mt-6 w-full max-w-[400px] flex justify-between text-[#FF00FF] text-sm border-t border-dashed border-[#333333] pt-2">
        <span>INPUT: [W,A,S,D] OR [ARROWS]</span>
        <span>INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
}
