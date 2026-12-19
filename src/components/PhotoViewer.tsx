import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import type { Photo } from '../types/photo';

interface PhotoViewerProps {
  photo: Photo;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function PhotoViewer({
  photo,
  onClose,
  onPrevious,
  onNext,
}: PhotoViewerProps) {
  useKeyboardNavigation({
    enabled: true,
    onClose,
    onPrevious,
    onNext,
  });

  return (
    <div className="viewer-backdrop" role="presentation" onClick={onClose}>
      <section
        className="viewer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={photo.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="viewer-close" onClick={onClose} aria-label="Close viewer">
          ×
        </button>
        <button
          className="viewer-arrow viewer-prev"
          onClick={onPrevious}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <img className="viewer-image" src={photo.imageUrl} alt={photo.title} />
        <button
          className="viewer-arrow viewer-next"
          onClick={onNext}
          aria-label="Next photo"
        >
          ›
        </button>
        <div className="viewer-caption">
          <div>
            <p className="eyebrow">{photo.category.toUpperCase()}</p>
            <h2>{photo.title}</h2>
            <p>{photo.description}</p>
          </div>
          <span>PHOTO BY {photo.author.toUpperCase()}</span>
        </div>
      </section>
    </div>
  );
}