import Logo from './components/Logo'

/**
 * The 404 page. Prerendered to dist/404.html as static markup with no script:
 * Vercel serves it with status 404 for any path the build doesn't contain.
 */
const NotFound = () => (
  <div className="min-h-screen flex flex-col">
    <a href="#main" className="btn btn-primary btn-sm lm-skip">Skip to content</a>
    <header className="lm-header scrolled">
      <div className="wrap lm-header-inner">
        <a href="/" className="lm-logo gap-2.5" aria-label="GradientWorks home">
          <Logo size={30} />
          <span className="font-serif" style={{ fontSize: 22, fontWeight: 560, letterSpacing: 'var(--tracking-display)' }}>
            GradientWorks
          </span>
        </a>
        <div className="lm-header-cta">
          <a href="/#contact" className="btn btn-primary btn-sm">Book a call</a>
        </div>
      </div>
    </header>
    <main id="main" className="flex-1 flex items-center" style={{ padding: 'calc(var(--header) + var(--secpad)) var(--gutter) var(--secpad)' }}>
      <div className="wrap text-center">
        <div className="eyebrow">Error 404</div>
        <h1 style={{ marginTop: 18 }}>
          This page <em>isn’t here.</em>
        </h1>
        <p className="sub" style={{ marginTop: 18, marginInline: 'auto' }}>
          The address may be mistyped, or the page has moved. Everything we do is
          on the homepage.
        </p>
        <div className="lm-ctas justify-center">
          <a href="/" className="btn btn-primary">Go to the homepage</a>
          <a href="/#contact" className="btn btn-glass">Book a call</a>
        </div>
      </div>
    </main>
  </div>
)

export default NotFound
