import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, GameState, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';
import { GlitchText } from './GlitchText';

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
  onHighScoreChange?: (highScore: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, onHighScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  useEffect(() => {
    onScoreChange?.(score);
  }, [score, onScoreChange]);

  useEffect(() => {
    onHighScoreChange?.(highScore);
  }, [highScore, onHighScoreChange]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection('RIGHT');
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameState('PLAYING');
  };

  const moveSnake = useCallback(() => {
    if (gameState !== 'PLAYING') return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameState('GAME_OVER');
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameState, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': 
          if (gameState === 'START' || gameState === 'GAME_OVER') resetGame();
          else if (gameState === 'PLAYING') setGameState('PAUSED');
          else if (gameState === 'PAUSED') setGameState('PLAYING');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameState]);

  useEffect(() => {
    if (gameState === 'PLAYING') {
      const interval = setInterval(moveSnake, speed);
      return () => clearInterval(interval);
    }
  }, [moveSnake, gameState, speed]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food
    ctx.fillStyle = '#FF00FF';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#FF00FF';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = '#39FF14';
      if (index === 0) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#39FF14';
      }
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
      ctx.shadowBlur = 0;
    });

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="p-1 bg-neon-green/10 border-2 border-neon-green green-glow">
          <canvas
            ref={canvasRef}
            width={440}
            height={440}
            className="bg-black block"
          />
        </div>
        
        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
            {gameState === 'START' && (
              <>
                <GlitchText text="SYNTH_SNAKE" as="h2" className="text-4xl font-black mb-4 text-neon-green" />
                <p className="text-neon-blue font-mono text-xs animate-pulse tracking-widest">PRESS SPACE TO INITIALIZE</p>
              </>
            )}
            {gameState === 'PAUSED' && (
              <>
                <GlitchText text="PAUSED" as="h2" className="text-4xl font-black mb-4 text-neon-blue" />
                <p className="text-neon-green font-mono text-xs animate-pulse tracking-widest">PRESS SPACE TO RESUME</p>
              </>
            )}
            {gameState === 'GAME_OVER' && (
              <>
                <GlitchText text="SYSTEM_FAILURE" as="h2" className="text-4xl font-black mb-2 text-neon-pink" />
                <p className="text-white font-mono text-sm mb-6 tracking-widest">SCORE: {score.toLocaleString()}</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 bg-neon-green text-black font-black hover:bg-white transition-colors green-glow uppercase tracking-widest text-xs"
                >
                  REBOOT_SYSTEM
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <div className="text-[10px] text-neon-green uppercase tracking-[4px] mb-1">Current Score</div>
        <div className="text-5xl font-black leading-none">{score.toLocaleString()}</div>
      </div>

      <div className="mt-6 flex gap-8 font-mono text-[9px] text-text-dim uppercase tracking-widest">
        <span>{'>'} ARROWS: NAVIGATE</span>
        <span>{'>'} SPACE: PAUSE</span>
      </div>
    </div>
  );
};

