export function MotionPrimer() {
  return (
    <script
      id="ddp-motion-primer"
      dangerouslySetInnerHTML={{
        __html: `if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.setAttribute('data-motion-enabled', 'true'); }`,
      }}
    />
  );
}
