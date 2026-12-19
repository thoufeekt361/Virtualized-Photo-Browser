import type { Photo } from '../types/photo';

interface PhotoCardProps {
  photo: Photo;
  onClick: (photo: Photo) => void;
}

export function PhotoCard({ photo, onClick }: PhotoCardProps) {
  return (
    <button
      className="photo-card"
      type="button"
      onClick={() => onClick(photo)}
      aria-label={`View ${photo.title}`}
    >
      <div className="photo-image-wrap">
        <img src={photo.imageUrl} alt={photo.title} loading="lazy" />
        <span className="view-hint">VIEW PHOTO ↗</span>
      </div>
      <div className="photo-meta">
        <div>
          <h2>{photo.title}</h2>
          <p>{photo.author}</p>
        </div>
        <span className="category">{photo.category}</span>
      </div>
    </button>
  );
}