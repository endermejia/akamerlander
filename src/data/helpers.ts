import type { ImageDimensions } from './types';
import dimensionsMap from './image-dimensions.json';

const dims = dimensionsMap as Record<string, ImageDimensions>;

export function imageSrc(id: string): string {
  return `/images/${id}.webp`;
}

export function imageSize(id: string): ImageDimensions {
  return dims[id] ?? { width: 1200, height: 800 };
}

export function gradeBucket(grade: string): 'V-6c+' | '7a-7b+' | '7c-7c+' | '8a+' {
  const g = grade.toLowerCase().replace(/\s+/g, '');
  if (g.includes('8a') || g.includes('8b') || g.includes('8c') || g.includes('9a')) return '8a+';
  if (g.includes('7c')) return '7c-7c+';
  if (g.includes('7a') || g.includes('7b')) return '7a-7b+';
  return 'V-6c+';
}

export function gradeTone(grade: string): 'easy' | 'mid' | 'hard' | 'extreme' {
  const b = gradeBucket(grade);
  if (b === '8a+') return 'extreme';
  if (b === '7c-7c+') return 'hard';
  if (b === '7a-7b+') return 'mid';
  return 'easy';
}
