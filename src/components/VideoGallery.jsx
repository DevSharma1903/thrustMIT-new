import { ArrowUpRight, Play } from 'lucide-react';
import { videoGalleryItems } from './videoGalleryData.js';
import './video-gallery.css';

const videoTarget = (item) => item.type === 'youtube'
  ? `https://www.youtube.com/watch?v=${item.id}`
  : item.link || item.url || item.videoUrl;

const SourceLabel = ({ item }) => (
  <span className="video-source-label">
    {item.type === 'youtube' ? 'YOUTUBE' : item.link ? 'INSTAGRAM' : 'THRUSTMIT VIDEO'}
  </span>
);

const VideoCard = ({ item }) => {
  const target = videoTarget(item);
  const hostedUrl = item.url || item.videoUrl;

  return (
    <article className="video-card">
      {item.type === 'youtube' ? (
        <a className="video-card-media video-card-youtube" href={target} target="_blank" rel="noreferrer" aria-label={`Watch ${item.title} on YouTube`}>
          <img
            src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
          <span className="video-play-mark"><Play size={16} fill="currentColor" aria-hidden="true" /></span>
          <span className="video-card-action">Watch on YouTube <ArrowUpRight size={14} aria-hidden="true" /></span>
        </a>
      ) : (
        <a className="video-card-media video-card-hosted" href={hostedUrl} target="_blank" rel="noreferrer" aria-label={`Play ${item.title}`}>
          {hostedUrl && (
            <video
              src={`${hostedUrl}#t=0.5`}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          )}
          <span className="video-play-mark"><Play size={16} fill="currentColor" aria-hidden="true" /></span>
          <span className="video-card-action">Play video <ArrowUpRight size={14} aria-hidden="true" /></span>
        </a>
      )}
      <div className="video-card-copy">
        <SourceLabel item={item} />
        <h3>{item.title}</h3>
        {item.subtitle && <p className="video-card-subtitle">{item.subtitle}</p>}
        {item.type !== 'youtube' && item.link && (
          <a className="video-original-link" href={item.link} target="_blank" rel="noreferrer">
            Open original post <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

const VideoGallery = ({ id, limit, onNavigate, showAllLink = false, title = 'Video gallery', eyebrow = 'MOVING IMAGE / PUBLIC MEDIA' }) => {
  const entries = Number.isInteger(limit) ? videoGalleryItems.slice(0, limit) : videoGalleryItems;
  const handleLink = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0 || !onNavigate) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate('/gallery');
  };

  return (
    <section className="video-gallery" id={id} aria-labelledby={`${id}-title`}>
      <div className="page-shell">
        <div className="video-gallery-heading">
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 id={`${id}-title`}>{title}</h2>
          </div>
          {showAllLink && (
            <a className="text-link" href="/gallery" onClick={handleLink}>
              All videos &amp; photos <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="video-gallery-grid">
          {entries.map((item) => <VideoCard key={item.key} item={item} />)}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
