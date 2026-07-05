/* Tweaks panel for the Jessica Jones portfolio.
   Writes CSS variables the site already reads — fully isolated from site.js. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#1E9E89",
  "pattern": 12,
  "marquee": 48,
  "radius": 16,
  "density": "default"
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent-2', t.accent);
    r.style.setProperty('--hero-pattern-op', (t.pattern / 100).toFixed(3));
    r.style.setProperty('--contact-pattern-op', (t.pattern / 100 * 0.6).toFixed(3));
    r.style.setProperty('--marquee-dur', t.marquee + 's');
    r.style.setProperty('--card-radius', t.radius + 'px');
    const space = { compact: 60, default: 88, spacious: 120 }[t.density] || 88;
    r.style.setProperty('--sec-space', space + 'px');
  }, [t.accent, t.pattern, t.marquee, t.radius, t.density]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Brand" />
      <TweakColor
        label="Accent"
        value={t.accent}
        options={['#168875', '#1E9E89', '#27BBA1', '#3C8A6E']}
        onChange={(v) => setTweak('accent', v)}
      />

      <TweakSection label="Texture & motion" />
      <TweakSlider
        label="Pattern intensity"
        value={t.pattern}
        min={0} max={28} step={1} unit="%"
        onChange={(v) => setTweak('pattern', v)}
      />
      <TweakSlider
        label="Logo loop"
        value={t.marquee}
        min={20} max={80} step={2} unit="s"
        onChange={(v) => setTweak('marquee', v)}
      />

      <TweakSection label="Layout" />
      <TweakSlider
        label="Card radius"
        value={t.radius}
        min={4} max={28} step={1} unit="px"
        onChange={(v) => setTweak('radius', v)}
      />
      <TweakRadio
        label="Section spacing"
        value={t.density}
        options={['compact', 'default', 'spacious']}
        onChange={(v) => setTweak('density', v)}
      />
    </TweaksPanel>
  );
}

(function mountTweaks() {
  const el = document.getElementById('tweaks-root');
  if (el && window.ReactDOM && window.useTweaks) {
    ReactDOM.createRoot(el).render(<TweaksApp />);
  }
})();
