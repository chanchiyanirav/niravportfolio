import React, { useEffect, useMemo, useRef, useState } from 'react';

// ============================================================================
// INLINE SVG ICONS (React 18 safe, zero external dependencies)
// ============================================================================

interface IconProps {
  className?: string;
}

const IconBase: React.FC<IconProps & { children: React.ReactNode }> = ({
  className = 'w-5 h-5',
  children,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const X: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconBase>
);

const Mail: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </IconBase>
);

const MessageCircle: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </IconBase>
);

const MapPin: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </IconBase>
);

const Send: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </IconBase>
);

const CheckCircle2: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);

const ArrowUpRight: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </IconBase>
);

const Layers: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </IconBase>
);

const Sparkles: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </IconBase>
);

const Wrench: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
  </IconBase>
);

const Copy: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </IconBase>
);

const Check: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <path d="M20 6 9 17l-5-5" />
  </IconBase>
);

const ZoomIn: React.FC<IconProps> = ({ className }) => (
  <IconBase className={className}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" x2="16.65" y1="21" y2="16.65" />
    <line x1="11" x2="11" y1="8" y2="14" />
    <line x1="8" x2="14" y1="11" y2="11" />
  </IconBase>
);

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ArtworkItem {
  src: string;
  title: string;
  objectPosition?: string;
}

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

interface ProjectItem {
  number: string;
  category: string;
  name: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  col1Image1: ArtworkItem;
  col1Image2: ArtworkItem;
  col2Image: ArtworkItem;
  extraImages?: ArtworkItem[];
}

// ============================================================================
// DATA & CONSTANTS
// ============================================================================

const HERO_PORTRAIT_FILE = 'my-nobg.jpg';

// Permanent direct hosted image URLs so all portfolio assets load automatically
const DEFAULT_ASSET_URLS: Record<string, string> = {
  [HERO_PORTRAIT_FILE]: '[https://ibb.co/5x67msC4][img]https://i.ibb.co/zHrkpPCx/1797340323402.png[/img][/url][url=https://ibb.co/fdyqYWLw][img]https://i.ibb.co/nMY6sytJ/IMG-20261216-001139.png[/img][/url],
  '3bhk poster design.jpg': 'https://i.ibb.co/3969tJ8w/3bhk-poster-design.png',
  'new portfolio 2027.jpg': 'https://i.ibb.co/GQcGqKj1/new-portfolio-2027.jpg',
  'mens day post.jpg': 'https://i.ibb.co/5hcRD16h/mens-day-post.jpg',
  'mens day post3.jpg': 'https://i.ibb.co/20rBDZ7Y/mens-day-post3.jpg',
  'odi no 1.jpg': 'https://i.ibb.co/ycMhYmNf/odi-no-1.jpg',
  'guru nanak jayanti.jpg': 'https://i.ibb.co/prrY9x1P/guru-nanak-jayanti.jpg',
  'WhatsApp Image 2024-03-25 at 10.31.19_a7ca2355.jpg':
    'https://i.ibb.co/77tzTV1/Whats-App-Image-2024-03-25-at-10-31-19-a7ca2355.jpg',
  'WORK PORTFOLIO.jpg': 'https://i.ibb.co/nsJDSWJy/WORK-PORTFOLIO.jpg',
  'post 3.jpg': 'https://i.ibb.co/t10TWzD/post-3.jpg',
  'WhatsApp Image 2024-03-25 at 10.31.19_184e954a.jpg':
    'https://i.ibb.co/n85pwm87/Whats-App-Image-2024-03-25-at-10-31-19-184e954a.jpg',
  'post.jpg': 'https://i.ibb.co/Xm4VFWG/post.jpg',
  'diwali post.jpg': 'https://i.ibb.co/b5pn4Pfc/diwali-post.jpg',
  'POST 4.jpg': 'https://i.ibb.co/vvKfqgkW/POST-4.jpg',
};

const getAssetUrl = (filename: string): string =>
  DEFAULT_ASSET_URLS[filename] || filename;

const ROW_1_ARTWORKS: ArtworkItem[] = [
  {
    src: 'WORK PORTFOLIO.jpg',
    title: 'Nike Zoom Structure — Sports Campaign',
    objectPosition: 'object-center',
  },
  {
    src: '3bhk poster design.jpg',
    title: 'Aurelia Residences — 3BHK Real Estate Poster',
    objectPosition: 'object-center',
  },
  {
    src: 'post.jpg',
    title: 'Nirav Furniture — Modern Furniture 40% Off',
    objectPosition: 'object-center',
  },
  {
    src: 'odi no 1.jpg',
    title: 'ICC No.1 ODI Batsman — Photo Manipulation',
    objectPosition: 'object-top',
  },
  {
    src: 'new portfolio 2027.jpg',
    title: 'Weekend Combo — Cafe Social Media Ad',
    objectPosition: 'object-center',
  },
  {
    src: 'mens day post.jpg',
    title: "International Men's Day — Soldiers Tribute",
    objectPosition: 'object-top',
  },
  {
    src: 'POST 4.jpg',
    title: 'Nirav Furniture — New Arrivals 50% Off',
    objectPosition: 'object-center',
  },
];

const ROW_2_ARTWORKS: ArtworkItem[] = [
  {
    src: 'mens day post3.jpg',
    title: "International Men's Day — Legends Tribute",
    objectPosition: 'object-center',
  },
  {
    src: 'WhatsApp Image 2024-03-25 at 10.31.19_184e954a.jpg',
    title: 'Nike Air Jordan — Sneaker Hero Banner',
    objectPosition: 'object-center',
  },
  {
    src: 'diwali post.jpg',
    title: 'Nirav Furniture — Happy Diwali Creative',
    objectPosition: 'object-center',
  },
  {
    src: 'post 3.jpg',
    title: 'New Arrival Sneakers — 50% Off Promo',
    objectPosition: 'object-center',
  },
  {
    src: 'WhatsApp Image 2024-03-25 at 10.31.19_a7ca2355.jpg',
    title: 'Work Hard Dream Big — Typography Cover',
    objectPosition: 'object-center',
  },
  {
    src: 'guru nanak jayanti.jpg',
    title: 'Guru Nanak Jayanti — Festival Greeting',
    objectPosition: 'object-center',
  },
];

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Brand Identity',
    description:
      'Crafting cohesive visual identities — from memorable logos and typography systems to brand guidelines that make businesses stand out.',
  },
  {
    number: '02',
    name: 'Social Media & Ad Creatives',
    description:
      'Scroll-stopping promotional posts, festival creatives, and performance ad designs built to boost engagement and conversions.',
  },
  {
    number: '03',
    name: 'Poster & Print Design',
    description:
      'High-impact posters, real estate brochures, flyers, and editorial layouts tailored for both digital campaigns and crisp print output.',
  },
  {
    number: '04',
    name: 'Photo Manipulation & Retouching',
    description:
      'Cinematic composite artwork, custom lighting blends, and dramatic visual storytelling for sports, tribute, and product visuals.',
  },
  {
    number: '05',
    name: 'UI & Web Graphics',
    description:
      'Clean, modern hero banners, e-commerce product showcases, and visual assets crafted for bold online brand experiences.',
  },
];

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'Client & Concept',
    name: 'Footwear & Streetwear Ads',
    summary:
      'A high-energy sneaker marketing series combining bold typography, dynamic lighting, and crisp product cutouts across social ads and web hero banners.',
    deliverables: [
      'Product Launch Social Ads',
      'E-Commerce Hero Banners',
      'Promotional Discount Creatives',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Typography'],
    col1Image1: {
      src: 'WORK PORTFOLIO.jpg',
      title: 'Nike Zoom Structure — Sports Campaign Banner',
      objectPosition: 'object-center',
    },
    col1Image2: {
      src: 'post 3.jpg',
      title: 'New Arrival Sneakers — 50% Off Promo',
      objectPosition: 'object-center',
    },
    col2Image: {
      src: 'WhatsApp Image 2024-03-25 at 10.31.19_184e954a.jpg',
      title: 'Nike Air Jordan — Sneaker UI Banner',
      objectPosition: 'object-center',
    },
  },
  {
    number: '02',
    category: 'Commercial',
    name: 'Brand & Real Estate Campaigns',
    summary:
      'Conversion-focused campaign posters spanning luxury real estate, hospitality offers, and editorial cover typography designed for immediate clarity.',
    deliverables: [
      'Real Estate Pre-Booking Poster',
      'Cafe Combo Social Media Creative',
      'Editorial Split-Typography Cover',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Layout Systems'],
    col1Image1: {
      src: 'new portfolio 2027.jpg',
      title: 'Weekend Combo — Cold Coffee & Sandwich Ad',
      objectPosition: 'object-center',
    },
    col1Image2: {
      src: 'WhatsApp Image 2024-03-25 at 10.31.19_a7ca2355.jpg',
      title: 'Work Hard Dream Big — Typography Cover',
      objectPosition: 'object-center',
    },
    col2Image: {
      src: '3bhk poster design.jpg',
      title: 'Aurelia Residences — 3BHK Real Estate Poster',
      objectPosition: 'object-center',
    },
  },
  {
    number: '03',
    category: 'Studio / Personal',
    name: 'Photo Manipulation & Tributes',
    summary:
      'Cinematic photo-manipulation compositions and cultural tribute artworks crafted with atmospheric lighting, depth, and expressive typography.',
    deliverables: [
      'Sports Milestone Poster',
      'National Tribute Creatives',
      'Festival Greeting Visuals',
    ],
    tools: ['Adobe Photoshop', 'Compositing', 'Color Grading'],
    col1Image1: {
      src: 'mens day post3.jpg',
      title: "International Men's Day — Legends Tribute",
      objectPosition: 'object-center',
    },
    col1Image2: {
      src: 'mens day post.jpg',
      title: "International Men's Day — Soldiers Tribute",
      objectPosition: 'object-top',
    },
    col2Image: {
      src: 'odi no 1.jpg',
      title: 'ICC No.1 ODI Batsman — Photo Manipulation',
      objectPosition: 'object-top',
    },
    extraImages: [
      {
        src: 'guru nanak jayanti.jpg',
        title: 'Guru Nanak Jayanti — Festival Greeting',
        objectPosition: 'object-center',
      },
    ],
  },
  {
    number: '04',
    category: 'Client / Branding',
    name: 'Nirav Furniture Campaign',
    summary:
      'A cohesive multi-post social media and seasonal campaign for Nirav Furniture blending minimalist architectural framing, festive concept art, and clean promotional hierarchy.',
    deliverables: [
      'New Arrivals 50% Off Hero Post',
      'Modern Furniture 40% Off Creative',
      'Festive Diwali Concept Manipulation',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Brand Direction'],
    col1Image1: {
      src: 'post.jpg',
      title: 'Nirav Furniture — Modern Furniture 40% Off',
      objectPosition: 'object-center',
    },
    col1Image2: {
      src: 'diwali post.jpg',
      title: 'Nirav Furniture — Happy Diwali Campaign',
      objectPosition: 'object-center',
    },
    col2Image: {
      src: 'POST 4.jpg',
      title: 'Nirav Furniture — New Arrivals 50% Off',
      objectPosition: 'object-center',
    },
  },
];

// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: React.ElementType;
  immediate?: boolean;
}

/**
 * FadeIn: IntersectionObserver + CSS transition wrapper supporting immediate
 * mount animation for above-the-fold hero elements and once-only scroll reveals.
 */
const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as = 'div',
  immediate = false,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const rafId = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px', threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return React.createElement(
    as,
    {
      ref,
      className,
      style: {
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translate3d(0, 0, 0)'
          : `translate3d(${x}px, ${y}px, 0)`,
        transition: `opacity ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s, transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      },
    },
    children
  );
};

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * PortfolioImage: Renders an artwork image with a graceful dark fallback.
 */
const PortfolioImage: React.FC<PortfolioImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-5 text-center bg-gradient-to-br from-[#19191d] via-[#121215] to-[#0c0c0e] text-[#D7E2EA]/80">
        <p className="text-xs sm:text-sm font-medium text-[#D7E2EA] line-clamp-2 max-w-[240px]">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

/**
 * Magnet: Mouse-following magnetic hover effect.
 * Tracks cursor position relative to element center and applies translate3d
 * when within `padding` pixels of the element's bounding box.
 */
const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}) => {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current) return;
      const rect = magnetRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = Math.abs(e.clientX - centerX);
      const distY = Math.abs(e.clientY - centerY);

      if (
        distX < rect.width / 2 + padding &&
        distY < rect.height / 2 + padding
      ) {
        setIsActive(true);
        const offsetX = (e.clientX - centerX) / strength;
        const offsetY = (e.clientY - centerY) / strength;
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsActive(false);
      setPosition({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [padding, strength]);

  return (
    <div
      ref={magnetRef}
      className={className}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * AnimatedText: Character-by-character scroll-driven opacity reveal (0.2 -> 1).
 * Groups characters by word so words wrap naturally without splitting mid-word,
 * and updates character opacities smoothly via requestAnimationFrame.
 */
const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const words = useMemo(() => text.split(' '), [text]);
  const totalChars = text.length;

  useEffect(() => {
    let rafId: number | null = null;

    const updateChars = () => {
      rafId = null;
      const el = paragraphRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Mirrors scroll offset ['start 0.8', 'end 0.2']
      const startY = vh * 0.8;
      const travel = vh * 0.6 + rect.height;
      const progress = Math.min(
        1,
        Math.max(0, (startY - rect.top) / (travel || 1))
      );

      for (let i = 0; i < totalChars; i++) {
        const span = charRefs.current[i];
        if (!span) continue;
        const start = i / totalChars;
        const end = (i + 1) / totalChars;
        const local = Math.min(
          1,
          Math.max(0, (progress - start) / (end - start || 1))
        );
        span.style.opacity = String(0.2 + local * 0.8);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateChars);
      }
    };

    updateChars();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [totalChars]);

  let charIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style}>
      {words.map((word, wIdx) => {
        const chars = word.split('');
        const wordElement = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const currentIdx = charIndex;
              charIndex += 1;
              return (
                <span key={cIdx} className="relative inline-block">
                  <span className="opacity-0 select-none" aria-hidden="true">
                    {char}
                  </span>
                  <span
                    ref={(node) => {
                      charRefs.current[currentIdx] = node;
                    }}
                    style={{ opacity: 0.2 }}
                    className="absolute inset-0 left-0 top-0"
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
        );

        if (wIdx < words.length - 1) {
          charIndex += 1;
        }

        return (
          <React.Fragment key={wIdx}>
            {wordElement}
            {wIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};

interface ContactButtonProps {
  onClick: () => void;
  className?: string;
}

/**
 * ContactButton: Signature gradient pill button with inner glow and white outline.
 */
const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </button>
  );
};

interface LiveProjectButtonProps {
  onClick: () => void;
  className?: string;
}

/**
 * LiveProjectButton: Ghost/outline pill button for project cards.
 */
const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-10 sm:py-3.5 text-xs sm:text-base hover:bg-[#D7E2EA]/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer inline-flex items-center gap-2 ${className}`}
    >
      <span>Live Project</span>
      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  );
};

// ============================================================================
// PAGE SECTIONS
// ============================================================================

interface HeroSectionProps {
  onOpenContact: () => void;
  portraitSrc: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  portraitSrc,
}) => {
  return (
    <section
      className="relative h-screen flex flex-col bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar */}
      <FadeIn immediate delay={0} y={-20} className="relative z-30">
        <nav
          aria-label="Primary Navigation"
          className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="#about"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
          >
            About
          </a>
          <a
            href="#services"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
          >
            Services
          </a>
          <a
            href="#projects"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="overflow-hidden w-full relative z-0 mt-6 sm:mt-4 md:-mt-5 px-2">
        <FadeIn immediate delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[14vw] md:text-[15.5vw] lg:text-[16.5vw] select-none">
            Hi, i&apos;m nirav
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[500px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn immediate delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div className="relative w-full">
              <img
                src={portraitSrc}
                alt="Nirav Chanchiya"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[78vh] block object-contain mix-blend-lighten select-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                }}
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="mt-auto relative z-20 flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 gap-4">
        <FadeIn immediate delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a graphic designer crafting bold visuals, scroll-stopping campaigns,
            and unforgettable brand identities
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};

interface MarqueeSectionProps {
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

/**
 * MarqueeSection: Two rows of Nirav's portfolio works moving
 * in opposite horizontal directions driven by page scroll position.
 */
const MarqueeSection: React.FC<MarqueeSectionProps> = ({
  onSelectArtwork,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOffset);
      }
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const tripledRow1 = [
    ...ROW_1_ARTWORKS,
    ...ROW_1_ARTWORKS,
    ...ROW_1_ARTWORKS,
  ];
  const tripledRow2 = [
    ...ROW_2_ARTWORKS,
    ...ROW_2_ARTWORKS,
    ...ROW_2_ARTWORKS,
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 — Moves RIGHT on scroll */}
        <div
          className="flex gap-3 -ml-[1200px]"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {tripledRow1.map((art, idx) => (
            <button
              key={`r1-${idx}`}
              type="button"
              onClick={() => onSelectArtwork(art)}
              className="w-[300px] sm:w-[360px] md:w-[420px] h-[220px] sm:h-[250px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#141414] cursor-pointer group relative text-left"
            >
              <PortfolioImage
                src={getAssetUrl(art.src)}
                alt={art.title}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  art.objectPosition || 'object-top'
                } transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between gap-2 pointer-events-none">
                <span className="text-xs sm:text-sm font-medium text-white truncate">
                  {art.title}
                </span>
                <ZoomIn className="w-4 h-4 text-[#D7E2EA] shrink-0" />
              </div>
            </button>
          ))}
        </div>

        {/* Row 2 — Moves LEFT on scroll */}
        <div
          className="flex gap-3 -ml-[300px]"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {tripledRow2.map((art, idx) => (
            <button
              key={`r2-${idx}`}
              type="button"
              onClick={() => onSelectArtwork(art)}
              className="w-[300px] sm:w-[360px] md:w-[420px] h-[220px] sm:h-[250px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#141414] cursor-pointer group relative text-left"
            >
              <PortfolioImage
                src={getAssetUrl(art.src)}
                alt={art.title}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  art.objectPosition || 'object-top'
                } transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between gap-2 pointer-events-none">
                <span className="text-xs sm:text-sm font-medium text-white truncate">
                  {art.title}
                </span>
                <ZoomIn className="w-4 h-4 text-[#D7E2EA] shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface AboutSectionProps {
  onOpenContact: () => void;
}

/**
 * AboutSection: Full-height centered bio with 4 floating 3D corner visuals
 * and character-by-character scroll-revealed copy.
 */
const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C]"
    >
      {/* Top-Left Decorative 3D Icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt=""
            aria-hidden="true"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left Decorative 3D Icon */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt=""
            aria-hidden="true"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-Right Decorative 3D Icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt=""
            aria-hidden="true"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right Decorative 3D Icon */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt=""
            aria-hidden="true"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text="I'm Nirav Chanchiya, the creative mind behind NiravCreative. Specializing in graphic design, social media campaigns, photo manipulation, and brand identities, I help businesses turn ideas into sharp, memorable visuals that command attention. Let's build something unforgettable together!"
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[580px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={24}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};

/**
 * ServicesSection: High-contrast white section with rounded top corners
 * and staggered 5-item graphic design services list.
 */
const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.1} y={30}>
            <div
              className={`flex items-start sm:items-center gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 ${
                index === 0 ? 'border-t border-[#0C0C0C]/15' : ''
              }`}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0 select-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light text-[#0C0C0C] opacity-60 leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  cardRef: (node: HTMLElement | null) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  cardRef,
  onSelectProject,
  onSelectArtwork,
}) => {
  return (
    <div className="min-h-[92vh] py-4 flex items-start justify-center sticky top-12 sm:top-16 md:top-20">
      <article
        ref={cardRef}
        style={{
          top: `${index * 24}px`,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-7 px-1 sm:px-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#D7E2EA] select-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 90px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#BBCCD7]/70">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-3xl md:text-4xl font-bold uppercase text-[#D7E2EA] leading-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project)} />
        </div>

        {/* Bottom Row — 2-Column Image Grid (40% / 60%) */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Left Column (40%): 2 Stacked Images */}
          <div className="w-full sm:w-[40%] flex flex-col gap-3 sm:gap-4">
            <div
              onClick={() => onSelectArtwork(project.col1Image1)}
              className="overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616] cursor-pointer group"
              style={{ height: 'clamp(130px, 15vw, 210px)' }}
            >
              <PortfolioImage
                src={getAssetUrl(project.col1Image1.src)}
                alt={project.col1Image1.title}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  project.col1Image1.objectPosition || 'object-top'
                } transition-transform duration-500 group-hover:scale-105`}
              />
            </div>
            <div
              onClick={() => onSelectArtwork(project.col1Image2)}
              className="overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616] cursor-pointer group"
              style={{ height: 'clamp(150px, 19vw, 270px)' }}
            >
              <PortfolioImage
                src={getAssetUrl(project.col1Image2.src)}
                alt={project.col1Image2.title}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  project.col1Image2.objectPosition || 'object-top'
                } transition-transform duration-500 group-hover:scale-105`}
              />
            </div>
          </div>

          {/* Right Column (60%): 1 Tall Image */}
          <div
            onClick={() => onSelectArtwork(project.col2Image)}
            className="w-full sm:w-[60%] h-[260px] sm:h-auto sm:flex-1 overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] bg-[#161616] cursor-pointer group"
          >
            <PortfolioImage
              src={getAssetUrl(project.col2Image.src)}
              alt={project.col2Image.title}
              loading="lazy"
              className={`w-full h-full object-cover ${
                project.col2Image.objectPosition || 'object-top'
              } transition-transform duration-500 group-hover:scale-105`}
            />
          </div>
        </div>
      </article>
    </div>
  );
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectArtwork: (artwork: ArtworkItem) => void;
  onOpenContact: () => void;
}

/**
 * ProjectsSection: Dark rounded section pulled over Services, featuring
 * sticky-stacking project cards with scroll-driven scale-down animation
 * and a minimal portfolio footer.
 */
const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onSelectArtwork,
  onOpenContact,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScales = () => {
      rafId = null;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const totalCards = PROJECTS.length;

      for (let index = 0; index < totalCards; index++) {
        const cardEl = cardRefs.current[index];
        if (!cardEl) continue;
        const targetScale = 1 - (totalCards - 1 - index) * 0.03;
        const rangeStart = index / totalCards;
        const local = Math.min(
          1,
          Math.max(0, (progress - rangeStart) / (1 - rangeStart || 1))
        );
        const scale = 1 - local * (1 - targetScale);
        cardEl.style.transform = `scale(${scale})`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScales);
      }
    };

    updateScales();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-16"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            cardRef={(node) => {
              cardRefs.current[index] = node;
            }}
            onSelectProject={onSelectProject}
            onSelectArtwork={onSelectArtwork}
          />
        ))}
      </div>

      {/* Minimal Footer */}
      <footer className="max-w-6xl mx-auto mt-20 pt-12 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <p className="text-lg sm:text-xl font-bold uppercase tracking-wider text-white">
            Nirav Chanchiya
          </p>
          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 mt-1">
            @niravcreative &bull; Graphic Designer &bull; Gujarat, India
          </p>
        </div>

        <ContactButton onClick={onOpenContact} />
      </footer>
    </section>
  );
};

// ============================================================================
// INTERACTIVE MODALS
// ============================================================================

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Social Media & Ad Creatives');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setService('Social Media & Ad Creatives');
    setMessage('');
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText('chanchiyanirav@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains active
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={resetAndClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto modal-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#111111] text-[#D7E2EA] p-6 sm:p-8 md:p-10 relative shadow-2xl my-auto modal-pop-in"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close contact modal"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-10 h-10 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-10">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
            <MapPin className="w-3.5 h-3.5" />
            Gujarat, India
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
            Nirav Chanchiya — NiravCreative
          </h3>
          <p className="text-sm sm:text-base text-[#D7E2EA]/70 font-light mt-1">
            Have a branding, social media, or print design project in mind?
            Reach out directly or send a quick brief below.
          </p>
        </div>

        {/* Direct Contact Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
          <div className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl border border-[#D7E2EA]/20 bg-[#181818] hover:border-[#D7E2EA]/50 transition-colors">
            <a
              href="mailto:chanchiyanirav@gmail.com"
              className="flex items-center gap-3 min-w-0 flex-1"
            >
              <div className="w-10 h-10 rounded-xl bg-[#D7E2EA]/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#D7E2EA]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
                  Email
                </div>
                <div className="text-sm font-medium text-white truncate">
                  chanchiyanirav@gmail.com
                </div>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email"
              className="p-2 rounded-lg hover:bg-white/10 text-[#D7E2EA]/70 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          <a
            href="https://wa.me/916351957531"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-[#D7E2EA]/20 bg-[#181818] hover:border-[#D7E2EA]/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
                WhatsApp / Phone
              </div>
              <div className="text-sm font-medium text-white truncate">
                +91 63519 57531
              </div>
            </div>
          </a>
        </div>

        {/* Inquiry Form or Success Feedback */}
        {submitted ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            <h4 className="text-xl font-semibold uppercase text-white">
              Inquiry Sent!
            </h4>
            <p className="text-sm text-[#D7E2EA]/80 max-w-md font-light">
              Thank you, {name}. Nirav Chanchiya will review your{' '}
              <span className="text-white font-medium">{service}</span> request
              and get back to you shortly at{' '}
              <span className="text-white font-medium">{email}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-2.5 rounded-full border border-[#D7E2EA]/40 text-xs uppercase tracking-widest text-white hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Patel"
                  className="w-full rounded-xl bg-[#181818] border border-[#D7E2EA]/20 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]/60"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl bg-[#181818] border border-[#D7E2EA]/20 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]/60"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5">
                Service Needed
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl bg-[#181818] border border-[#D7E2EA]/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D7E2EA]/60"
              >
                {SERVICES.map((s) => (
                  <option key={s.number} value={s.name}>
                    {s.number} — {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5">
                Project Details
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your brand, timeline, and goals..."
                className="w-full rounded-xl bg-[#181818] border border-[#D7E2EA]/20 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]/60 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full py-3.5 text-sm font-medium uppercase tracking-widest text-white flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow:
                  '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              <Send className="w-4 h-4" />
              <span>Send Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenContact: () => void;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  onClose,
  onOpenContact,
  onSelectArtwork,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const images: ArtworkItem[] = [
    project.col2Image,
    project.col1Image1,
    project.col1Image2,
    ...(project.extraImages || []),
  ];

  const activeImage = images[activeImageIndex] || images[0];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto modal-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-[36px] border border-[#D7E2EA]/25 bg-[#111111] text-[#D7E2EA] p-5 sm:p-8 relative shadow-2xl my-auto modal-pop-in"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full border border-[#D7E2EA]/25 bg-[#111111]/80 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-baseline gap-3 sm:gap-5 mb-6 pr-12">
          <span className="text-4xl sm:text-5xl font-black text-[#D7E2EA]">
            {project.number}
          </span>
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
              {project.category}
            </p>
            <h3 className="text-2xl sm:text-4xl font-bold uppercase text-white leading-tight">
              {project.name}
            </h3>
          </div>
        </div>

        {/* Lightbox Gallery + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div
              onClick={() => onSelectArtwork(activeImage)}
              className="overflow-hidden rounded-[28px] border border-[#D7E2EA]/15 bg-[#0C0C0C] h-[300px] sm:h-[380px] flex items-center justify-center relative cursor-pointer group"
            >
              <PortfolioImage
                src={getAssetUrl(activeImage.src)}
                alt={activeImage.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/70 border border-white/15 text-xs text-white flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom Fullscreen</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#D7E2EA]/80 text-center">
              {activeImage.title}
            </p>
            <div
              className={`grid gap-3 ${
                images.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
              }`}
            >
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`overflow-hidden rounded-2xl border-2 aspect-[4/3] bg-[#0C0C0C] cursor-pointer transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#D7E2EA] opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <PortfolioImage
                    src={getAssetUrl(img.src)}
                    alt={img.title}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Project Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Project Overview</span>
                </div>
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/90 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2.5">
                  <Layers className="w-4 h-4" />
                  <span>Deliverables</span>
                </div>
                <ul className="space-y-1.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#D7E2EA]/90 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BBCCD7]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2.5">
                  <Wrench className="w-4 h-4" />
                  <span>Tools Used</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider border border-[#D7E2EA]/25 bg-[#181818] text-[#D7E2EA]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <ContactButton
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LightboxModalProps {
  artwork: ArtworkItem | null;
  onClose: () => void;
}

/**
 * LightboxModal: Full-screen uncropped image viewer for inspecting any design.
 */
const LightboxModal: React.FC<LightboxModalProps> = ({ artwork, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (artwork) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 modal-fade-in"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="fixed top-5 right-5 sm:top-7 sm:right-7 w-11 h-11 rounded-full border border-white/25 bg-black/60 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-4 modal-pop-in"
      >
        <img
          src={getAssetUrl(artwork.src)}
          alt={artwork.title}
          referrerPolicy="no-referrer"
          className="max-w-full max-h-[78vh] object-contain rounded-2xl shadow-2xl border border-white/10"
        />
        <p className="text-sm sm:text-base font-medium text-[#D7E2EA] text-center">
          {artwork.title}
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP
// ============================================================================

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [lightboxArtwork, setLightboxArtwork] = useState<ArtworkItem | null>(
    null
  );

  useEffect(() => {
    document.title = 'Nirav Chanchiya -- Graphic Designer';
  }, []);

  return (
    <>
      {/* Global Styles & Kanit Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
          background-color: #0C0C0C;
        }

        html, body, #root {
          background-color: #0C0C0C;
          font-family: 'Kanit', sans-serif;
          color: #D7E2EA;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hero-heading {
          background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalPopIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-fade-in {
          animation: modalFadeIn 0.2s ease-out forwards;
        }

        .modal-pop-in {
          animation: modalPopIn 0.24s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
        }
      `}</style>

      {/* Main Page Wrapper */}
      <main
        className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}
      >
        <HeroSection
          onOpenContact={() => setIsContactOpen(true)}
          portraitSrc={getAssetUrl(HERO_PORTRAIT_FILE)}
        />

        <MarqueeSection
          onSelectArtwork={(artwork) => setLightboxArtwork(artwork)}
        />

        <AboutSection onOpenContact={() => setIsContactOpen(true)} />

        <ServicesSection />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
          onSelectArtwork={(artwork) => setLightboxArtwork(artwork)}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setIsContactOpen(true)}
        onSelectArtwork={(artwork) => setLightboxArtwork(artwork)}
      />

      <LightboxModal
        artwork={lightboxArtwork}
        onClose={() => setLightboxArtwork(null)}
      />
    </>
  );
}
