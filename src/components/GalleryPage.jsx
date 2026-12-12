import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { galleryItems } from '../data/media.js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';

const GalleryPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);

  const closeViewer = () => {
    returnFocusRef.current = activeIndex;
    setActiveIndex(null);
  };

  useEffect(() => {
    if (activeIndex === null) {
      if (Number.isInteger(returnFocusRef.current)) {
        document.querySelector(`[data-gallery-card="${returnFocusRef.current}"]`)?.focus();
      }
      return undefined;
    }

    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % galleryItems.length);
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + galleryItems.length) % galleryItems.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeImage = activeIndex === null ? null : galleryItems[activeIndex];

  return (
    <div className="inner-page gallery-page">
      <PageHeader {...routeContent.gallery} aside={`${String(galleryItems.length).padStart(2, '0')} ${routeContent.gallery.asideSuffix}`} />
      <section className="section-frame inner-index-section" aria-label="Image archive">
        <div className="gallery-grid">
          {galleryItems.map((image, index) => (
            <Reveal key={image.id} as="button" type="button" className={`gallery-card gallery-card-${(index % 5) + 1}`} onClick={() => { returnFocusRef.current = index; setActiveIndex(index); }} delay={Math.min(index % 5, 4) * 0.035} aria-label={`${routeContent.gallery.openImage} ${String(index + 1).padStart(2, '0')}`} data-gallery-card={index}>
              <img src={image.src} alt="" loading="lazy" />
              <span className="gallery-card-index">{routeContent.gallery.imageRecord} / {String(index + 1).padStart(2, '0')}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {activeImage && (
        <div className="image-viewer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeViewer(); }}>
          <section className="image-viewer" role="dialog" aria-modal="true" aria-label={`Image archive record ${String(activeIndex + 1).padStart(2, '0')}`}>
            <button ref={closeButtonRef} className="viewer-close" type="button" onClick={closeViewer} aria-label={routeContent.gallery.closeImage}><X size={20} /></button>
            <button className="viewer-arrow viewer-prev" type="button" onClick={() => setActiveIndex((activeIndex - 1 + galleryItems.length) % galleryItems.length)} aria-label={routeContent.gallery.previousImage}><ArrowLeft size={19} /></button>
            <img src={activeImage.src} alt={`thrustMIT image archive, record ${String(activeIndex + 1).padStart(2, '0')}`} />
            <button className="viewer-arrow viewer-next" type="button" onClick={() => setActiveIndex((activeIndex + 1) % galleryItems.length)} aria-label={routeContent.gallery.nextImage}><ArrowRight size={19} /></button>
            <p>{routeContent.gallery.imageRecord} ARCHIVE / {String(activeIndex + 1).padStart(2, '0')}</p>
          </section>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
