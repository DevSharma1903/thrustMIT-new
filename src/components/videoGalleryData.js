import { heroSlides, mediaItems } from '../data/media.js';

export const videoGalleryItems = [
  ...mediaItems.map((item, index) => ({ ...item, key: `media-${index}` })),
  ...heroSlides.map((slide, index) => ({
    ...slide,
    key: `feature-${index}`,
    type: 'hosted-video',
    url: slide.videoUrl
  }))
];
