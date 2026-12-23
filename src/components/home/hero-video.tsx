'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const poster = '/assets/images/hero-video-poster-v3.webp';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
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
    if (!videoEnabled || failed) return;
    const video = videoRef.current;
    if (!video) return;

    void video.play().catch(() => setPlaying(false));
    return () => video.pause();
  }, [failed, videoEnabled]);

  return (
    <div className="hero-media" aria-hidden="true">
      <Image
        className="hero-video-poster"
        src={poster}
        alt=""
        fill
        sizes="100vw"
        preload
      />
      {videoEnabled && !failed ? (
        <video
          ref={videoRef}
          className={`hero-background-video${playing ? ' is-playing' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => {
            setPlaying(false);
            setFailed(true);
          }}
        >
          <source
            src="/assets/videos/hero-background-v3.mp4"
            type="video/mp4"
          />
        </video>
      ) : null}
    </div>
  );
}
