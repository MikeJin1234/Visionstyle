
import { FaceShape, FaceShapeDetails } from './types';

export const FACE_SHAPES_DATA: Record<FaceShape, FaceShapeDetails> = {
  'Round': {
    shape: 'Round',
    traits: 'Soft curves, full cheeks, width ≈ height, no sharp angles',
    bestStyles: ['Rectangular', 'Square', 'Wayfarer', 'Geometric', 'Browline'],
    whyItWorks: 'Angular frames add contrast and definition, making the face look slimmer and longer',
    toAvoid: ['Round', 'Oval', 'Rimless']
  },
  'Oval': {
    shape: 'Oval',
    traits: 'Balanced proportions, slightly longer than wide, soft jaw',
    bestStyles: ['Square', 'Round', 'Aviator', 'Cat-eye', 'Oversized'],
    whyItWorks: 'Naturally balanced face can support both sharp and soft frames',
    toAvoid: ['Too large frames', 'Too small frames']
  },
  'Square': {
    shape: 'Square',
    traits: 'Strong jawline, wide forehead, sharp angles',
    bestStyles: ['Round', 'Oval', 'Aviator', 'Thin metal frames'],
    whyItWorks: 'Curved frames soften sharp facial lines',
    toAvoid: ['Boxy', 'Square', 'Thick angular frames']
  },
  'Heart': {
    shape: 'Heart',
    traits: 'Wide forehead, narrow chin, high cheekbones',
    bestStyles: ['Round', 'Oval', 'Aviator', 'Light-colored', 'Rimless'],
    whyItWorks: 'Adds visual weight to the lower face, balances forehead',
    toAvoid: ['Top-heavy frames', 'Thick browline styles']
  },
  'Diamond': {
    shape: 'Diamond',
    traits: 'Narrow forehead & chin, wide cheekbones',
    bestStyles: ['Oval', 'Cat-eye', 'Rimless', 'Browline'],
    whyItWorks: 'Highlights eyes and softens cheekbone width',
    toAvoid: ['Narrow frames', 'Boxy styles']
  },
  'Rectangle': {
    shape: 'Rectangle',
    traits: 'Long face, straight sides, length > width',
    bestStyles: ['Oversized', 'Square', 'Wayfarer', 'Deep frames'],
    whyItWorks: 'Adds width and breaks vertical length',
    toAvoid: ['Small frames', 'Narrow frames']
  },
  'Triangle': {
    shape: 'Triangle',
    traits: 'Narrow forehead, wide jawline',
    bestStyles: ['Cat-eye', 'Browline', 'Top-heavy frames'],
    whyItWorks: 'Draws attention upward, balances jaw',
    toAvoid: ['Bottom-heavy frames']
  },
  'Pear': {
    shape: 'Pear',
    traits: 'Small upper face, wide lower face',
    bestStyles: ['Browline', 'Cat-eye', 'Bold upper frame designs'],
    whyItWorks: 'Emphasizes upper face to balance proportions',
    toAvoid: ['Thin frames', 'Rimless frames']
  },
  'Long Oval': {
    shape: 'Long Oval',
    traits: 'Like oval but noticeably longer',
    bestStyles: ['Tall frames', 'Oversized', 'Square'],
    whyItWorks: 'Adds height coverage and visual balance',
    toAvoid: ['Narrow frames', 'Short frames']
  }
};
