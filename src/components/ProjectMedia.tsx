import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { ProjectHowItWorks } from './ProjectHowItWorks';

interface ProjectMediaProps {
  projectId: string;
  description: string;
}

export const ProjectMedia: React.FC<ProjectMediaProps> = ({
  projectId,
  description,
}) => {
  const manifest =
    typeof __PROJECT_MEDIA__ !== 'undefined' ? __PROJECT_MEDIA__[projectId] : undefined;

  const hasMp4 = Boolean(manifest?.mp4);
  const hasWebm = Boolean(manifest?.webm);
  const hasVideo = hasMp4 || hasWebm;
  const hasPoster = Boolean(manifest?.webp);

  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userRequestedPlay, setUserRequestedPlay] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const showVideo = hasVideo && !videoFailed;
  const showPoster = hasPoster && !posterFailed;

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Track viewport visibility for autoplay / pause
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !showVideo || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [showVideo]);

  // Play only while in view; respect reduced motion (click-to-play only) and user pause
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;

    const shouldPlay = inView && !userPaused && (!reducedMotion || userRequestedPlay);

    if (shouldPlay) {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [inView, userPaused, reducedMotion, userRequestedPlay, showVideo]);

  // If no real video exists in public/projects/, show the animated "How it works" illustration
  if (!showVideo) {
    if (showPoster) {
      return (
        <figure className="border-b-2 border-pitch bg-blueprint/40">
          <div className="relative aspect-video w-full overflow-hidden bg-pitch">
            <img
              src={`./projects/${projectId}.webp`}
              alt={description}
              loading="lazy"
              onError={() => setPosterFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="px-5 py-2.5 text-sm text-pitch/80 bg-white border-t-2 border-pitch leading-snug">
            {description}
          </figcaption>
        </figure>
      );
    }

    return <ProjectHowItWorks projectId={projectId} description={description} />;
  }

  const posterUrl = showPoster ? `./projects/${projectId}.webp` : undefined;

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      setUserRequestedPlay(true);
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
    } else {
      setUserPaused(true);
      setUserRequestedPlay(false);
      video.pause();
    }
  };

  return (
    <figure ref={containerRef} className="border-b-2 border-pitch bg-blueprint/40">
      <div className="relative aspect-video w-full overflow-hidden bg-pitch">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={posterUrl}
          aria-label={description}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover"
        >
          {hasMp4 && <source src={`./projects/${projectId}.mp4`} type="video/mp4" />}
          {hasWebm && <source src={`./projects/${projectId}.webm`} type="video/webm" />}
        </video>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause project demo video' : 'Play project demo video'}
          aria-pressed={isPlaying}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-pitch border-2 border-pitch bp-shadow-sm hover:bg-cobalt hover:text-white font-mono text-xs font-bold uppercase transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      <figcaption className="px-5 py-2.5 text-sm text-pitch/80 bg-white border-t-2 border-pitch leading-snug">
        {description}
      </figcaption>
    </figure>
  );
};
