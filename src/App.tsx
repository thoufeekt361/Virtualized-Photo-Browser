import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { PhotoGrid } from './components/PhotoGrid';
import { PhotoViewer } from './components/PhotoViewer';
import { photos } from './features/photos/photoData';
import type { Photo } from './types/photo';

function App() {
  const [query, setQuery] = useState('');
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  const filteredPhotos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return photos;

    return photos.filter((photo) =>
      `${photo.title} ${photo.category} ${photo.author}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  const openPhoto = (photo: Photo) => setActivePhoto(photo);

  const showAdjacentPhoto = (direction: -1 | 1) => {
    if (!activePhoto) return;
    const currentIndex = filteredPhotos.findIndex(
      (photo) => photo.id === activePhoto.id,
    );
    const nextIndex =
      (currentIndex + direction + filteredPhotos.length) %
      filteredPhotos.length;
    setActivePhoto(filteredPhotos[nextIndex] ?? null);
  };

  return (
    <main className="app-shell">
      <Header query={query} onQueryChange={setQuery} />
      <section className="intro">
        <div>
          <p className="eyebrow">YOUR VISUAL COLLECTION</p>
          <h1>Explore the moments.</h1>
          <p className="intro-copy">
            A little inspiration, beautifully organized.
          </p>
        </div>
        <div className="photo-count">
          <strong>{filteredPhotos.length.toString().padStart(2, '0')}</strong>
          <span>PHOTOS</span>
        </div>
      </section>

      {filteredPhotos.length > 0 ? (
        <PhotoGrid photos={filteredPhotos} onPhotoClick={openPhoto} />
      ) : (
        <div className="empty-state">
          <span className="empty-icon">⌕</span>
          <h2>No photos found</h2>
          <p>Try another title, category, or photographer.</p>
        </div>
      )}

      <footer className="footer">
        <span>FRAME / PHOTO LIBRARY</span>
        <span>BUILT WITH REACT + TYPESCRIPT</span>
      </footer>

      {activePhoto && (
        <PhotoViewer
          photo={activePhoto}
          onClose={() => setActivePhoto(null)}
          onPrevious={() => showAdjacentPhoto(-1)}
          onNext={() => showAdjacentPhoto(1)}
        />
      )}
    </main>
  );
}

export default App;