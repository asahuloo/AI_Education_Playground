import type { CarPart, PartId } from './types';
import engine from './engine/content.ts';
import suspension from './suspension/content.ts';
import brakes from './brakes/content.ts';
import transmission from './transmission/content.ts';
import wheels from './wheels/content.ts';
import steering from './steering/content.ts';
import battery from './battery/content.ts';
import cooling from './cooling/content.ts';

export type { CarPart, PartId } from './types';
export const carParts: CarPart[] = [
  engine,
  suspension,
  brakes,
  transmission,
  wheels,
  steering,
  battery,
  cooling,
];
export const getPart = (id?: string) => carParts.find((part) => part.id === id);
export const partLink = (id: PartId) => `#/car-parts/${id}`;
