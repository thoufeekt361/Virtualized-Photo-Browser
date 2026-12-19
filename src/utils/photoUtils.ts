import type { Photo } from '../types/photo';

export function getPhotoLabel(photo: Photo): string {
  return `${photo.title} — ${photo.category}`;
}