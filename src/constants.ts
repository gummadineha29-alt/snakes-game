import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'VOID_PROTOCOL',
    artist: 'NEURAL_GHOST',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/400/400',
  },
  {
    id: '2',
    title: 'CYBER_PULSE',
    artist: 'DATA_DRIP',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/400/400',
  },
  {
    id: '3',
    title: 'STATIC_DREAMS',
    artist: 'BIT_CRUSHER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/400/400',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;
export const SPEED_INCREMENT = 2;
