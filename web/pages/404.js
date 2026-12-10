import Head from 'next/head';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>Page Not Found | GVR Pest Control Hyderabad</title>
        <meta name="description" content="This page couldn't be found. Head back to GVR Pest Control's homepage or get in touch for pest control and deep cleaning services in Hyderabad." />
        <meta name="robots" content="noindex, follow" />
        <link rel="icon" type="image/png" href="/assets/images/optimized/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/brand-additions.css" />
      </Head>
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '32px 20px',
          background: 'linear-gradient(135deg, #2E2419 0%, #3A2E1E 60%, #2B241D 100%)',
          fontFamily: "'Inter', -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <a href="/" style={{ marginBottom: 28 }}>
          <img
            src="/assets/images/optimized/logo-lockup.webp"
            alt="GVR Pest Control"
            width={100}
            height={107}
            style={{ height: 80, width: 'auto' }}
          />
        </a>
        <div
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(64px, 14vw, 120px)',
            lineHeight: 1,
            color: '#B5CE64',
            letterSpacing: '-0.02em',
          }}
        >
          404
        </div>
        <h1
          style={{
            fontFamily: "'Poppins', sans-serif",
            color: '#FFFFFF',
            fontSize: 'clamp(22px, 4vw, 32px)',
            margin: '16px 0 10px',
          }}
        >
          Page Not Found
        </h1>
        <p style={{ color: '#D8D2C4', maxWidth: 480, margin: '0 0 32px', fontSize: 16, lineHeight: 1.6 }}>
          The page you're looking for doesn't exist or may have moved. Let's get you back on track.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="/" className="btn btn--gold">
            <span>Back to Home</span>
          </a>
          <a href="/contact.html" className="btn btn--secondary-outline">
            <span>Contact Us</span>
          </a>
        </div>
        <a
          href="https://wa.me/919154566701?text=Hello%20GVR%20Pest%20Control"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#B5CE64', marginTop: 28, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}
        >
          Or chat with us on WhatsApp →
        </a>
      </main>
    </>
  );
}
