'use client';

import { useEffect, useRef, useState } from 'react';

const desktopMedia = {
  poster: '/assets/images/hero-video-poster-v3.webp',
  video: '/assets/videos/hero-background-v3.mp4',
};
// Portrait cut for phones.
const mobileMedia = {
  poster: '/assets/images/hero-video-poster-mobile.webp',
  video: '/assets/videos/hero-background-mobile.mp4',
};
const mobileQuery = '(max-width: 767px)';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    const syncMotionPreference = () => {
      const enabled = !motionPreference.matches;
      setVideoEnabled(enabled);
      if (!enabled) {
        videoRef.current?.pause();
        setPlaying(false);
      }
    };

    syncMotionPreference();
    motionPreference.addEventListener('change', syncMotionPreference);
    return () =>
      motionPreference.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    const viewport = window.matchMedia(mobileQuery);
    const syncViewport = () => {
      setMobile(viewport.matches);
      setPlaying(false);
    };
    syncViewport();
    viewport.addEventListener('change', syncViewport);
    return () => viewport.removeEventListener('change', syncViewport);
  }, []);

  const media = mobile ? mobileMedia : desktopMedia;

  useEffect(() => {
    if (!videoEnabled || failed) return;
    const video = videoRef.current;
    if (!video) return;

    void video.play().catch(() => setPlaying(false));
    return () => video.pause();
  }, [failed, mobile, videoEnabled]);

  return (
    <div className="hero-media" aria-hidden="true">
      <picture>
        <source media={mobileQuery} srcSet={mobileMedia.poster} />
        <img
          className="hero-video-poster"
          src={desktopMedia.poster}
          alt=""
          fetchPriority="high"
        />
      </picture>
      {videoEnabled && !failed ? (
        <video
          key={media.video}
          ref={videoRef}
          className={`hero-background-video${playing ? ' is-playing' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={media.poster}
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => {
            setPlaying(false);
            setFailed(true);
          }}
        >
          <source src={media.video} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
