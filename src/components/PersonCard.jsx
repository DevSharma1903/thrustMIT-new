import { useState } from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const platforms = {
  linkedin: { label: 'LinkedIn', Icon: Linkedin },
  github: { label: 'GitHub', Icon: Github },
  twitter: { label: 'Twitter', Icon: Twitter }
};

const PersonCard = ({ member, title, eager = false }) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const hasPhoto = member.image && !photoFailed;
  const initials = member.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('');
  const links = Object.entries(member.socials ?? {}).filter(([platform, href]) => (
    Object.hasOwn(platforms, platform) && /^https:\/\//i.test(href)
  ));

  return (
    <article className="person-card">
      <div className="person-card-portrait" aria-hidden="true">
        {hasPhoto ? (
          <img
            src={member.image}
            srcSet={`${member.image.replace('.webp', '-768.webp')} 768w, ${member.image} 1440w`}
            sizes="(max-width: 540px) calc(100vw - 2rem), (max-width: 800px) 45vw, (max-width: 1050px) 31vw, 300px"
            alt=""
            width="1440"
            height="1512"
            decoding="async"
            loading={eager ? 'eager' : 'lazy'}
            onError={() => setPhotoFailed(true)}
          />
        ) : (
          <span className="person-card-initials">{initials}</span>
        )}
      </div>
      <div className="person-card-copy">
        <h3>{member.name}</h3>
        <p>{title}</p>
      </div>
      <div className="person-card-social-row">
        {links.length > 0 && (
          <ul className="person-card-socials" aria-label={`Social links for ${member.name}`}>
            {links.map(([platform, href]) => {
              const { label, Icon } = platforms[platform];
              return (
                <li key={platform}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <Icon size={19} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </article>
  );
};

export default PersonCard;
