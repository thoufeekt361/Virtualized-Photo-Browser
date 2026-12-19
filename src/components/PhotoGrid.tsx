import { useVirtualization } from '../hooks/useVirtualization';
import type { Photo } from '../types/photo';
import { PhotoCard } from './PhotoCard';

interface PhotoGridProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
}

export function PhotoGrid({ photos, onPhotoClick }: PhotoGridProps) {
  const columns = 3;
  const rowHeight = 360;
  const { startIndex, endIndex, totalHeight, offsetTop } = useVirtualization({
    itemCount: photos.length,
    columns,
    rowHeight,
    overscan: 2,
  });
  const visiblePhotos = photos.slice(startIndex, endIndex);

  return (
    <div className="virtual-spacer" style={{ height: totalHeight }}>
      <div
        className="photo-grid"
        style={{ transform: `translateY(${offsetTop}px)` }}
      >
        {visiblePhotos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} onClick={onPhotoClick} />
        ))}
      </div>
    </div>
  );
}