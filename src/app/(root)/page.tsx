import Link from 'next/link';

export default function SetupPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <h1>DDP Egypt website setup</h1>
        <p>
          Homepage design notes are needed before visual sections are added.
        </p>
        <p>
          <Link href="/en/" lang="en" prefetch={false}>
            English
          </Link>{' '}
          ·{' '}
          <Link href="/ar/" lang="ar" dir="rtl" prefetch={false}>
            العربية
          </Link>
        </p>
      </main>
    </>
  );
}
