import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PRODUCTS = [
  {
    id: '1',
    name: 'AUVIA LOGO TEE',
    price: 4500,
    category: 'TOPS',
    image: 'https://picsum.photos/seed/tee1/800/1000',
    description: 'Heavyweight cotton tee with signature Auvia branding. Oversized fit.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'BRUTALIST HOODIE',
    price: 8500,
    category: 'OUTERWEAR',
    image: 'https://picsum.photos/seed/hoodie1/800/1000',
    description: 'Double-layered hoodie with raw edge detailing. Acid wash finish.',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: '3',
    name: 'CARGO PANTS V1',
    price: 7200,
    category: 'BOTTOMS',
    image: 'https://picsum.photos/seed/pants1/800/1000',
    description: 'Multi-pocket tactical pants. Adjustable hem.',
    sizes: ['30', '32', '34', '36'],
  },
  {
    id: '4',
    name: 'ACID BEANIE',
    price: 2500,
    category: 'ACCESSORIES',
    image: 'https://picsum.photos/seed/beanie1/800/1000',
    description: 'Ribbed knit beanie in signature acid lime.',
    sizes: ['OS'],
  },
  {
    id: '5',
    name: 'ARCHITECT JACKET',
    price: 12000,
    category: 'OUTERWEAR',
    image: 'https://picsum.photos/seed/jacket1/800/1000',
    description: 'Structured canvas jacket with industrial hardware.',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: '6',
    name: 'GRID MESH TOP',
    price: 5500,
    category: 'TOPS',
    image: 'https://picsum.photos/seed/top2/800/1000',
    description: 'Breathable mesh top with grid pattern print.',
    sizes: ['S', 'M', 'L'],
  },
];
