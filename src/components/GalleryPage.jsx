import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { galleryItems } from '../data/media.js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';
import VideoGallery from './VideoGallery.jsx';
import { videoGalleryItems } from './videoGalleryData.js';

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
      <PageHeader {...routeContent.gallery} aside={`${String(videoGalleryItems.length).padStart(2, '0')} VIDEO / ${String(galleryItems.length).padStart(2, '0')} IMAGE RECORDS`} />
      <nav className="video-gallery-switcher" aria-label="Gallery sections">
        <a href="#videos">Video gallery</a>
        <a href="#images">Image archive</a>
      </nav>
      <VideoGallery id="videos" title="Video gallery" eyebrow="TEAM MEDIA / MOVING IMAGE" />
      <section className="section-frame inner-index-section" id="images" aria-label="Image archive">
        <h2 className="gallery-image-heading">Image archive</h2>
        <p className="profile-review-note">These records are from the existing public media collection; captions and event context are under review.</p>
        <div className="gallery-grid">
          {galleryItems.map((image, index) => (
            <Reveal as="button" key={image.id} type="button" className={`gallery-card gallery-card-${(index % 8) + 1}`} delay={(index % 8) * 0.025} onClick={() => { returnFocusRef.current = index; setActiveIndex(index); }} aria-label={`${routeContent.gallery.openImage} ${String(index + 1).padStart(2, '0')}`} data-gallery-card={index}>
              <img src={image.src} alt="" loading="lazy" />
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
            <p>{routeContent.gallery.imageRecord} archive</p>
          </section>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
