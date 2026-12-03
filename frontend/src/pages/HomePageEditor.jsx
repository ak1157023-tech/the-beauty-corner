import { useEffect, useState } from 'react';
import './HomePageEditor.css';

const EMPTY = {
  hero: { title: 'Elegance in Every Detail.', subtitle: 'Fashion, beauty and jewellery, chosen with care.', ctaLabel: 'Shop new arrivals', ctaLink: '/new-arrivals', secondaryLabel: 'Explore women', secondaryLink: '/women', imageUrl: '', imageAlt: '' },
  promo: { active: false, title: '', text: '', ctaLabel: '', ctaLink: '/shop' },
  brandStory: { title: '', body: '', ctaLabel: '', ctaLink: '/about', imageUrl: '' },
  homePage: { showHero: true, showCollections: true, showMenCollection: false, showKidsCollection: false, collectionsTitle: 'Shop by collection', showNewArrivals: true, newArrivalsTitle: 'New Arrivals', showPromo: true, showBestSellers: true, bestSellersTitle: 'Best Sellers', showFeatured: true, featuredTitle: 'Featured', showBrandStory: true, showNewsletter: true },
  logo: { imageUrl: '', imageAlt: 'The Beauty Corner' },
  theme: { primary: '#111111', accent: '#e8dfd2', background: '#faf9f6' },
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const safeUrl = (value) => /^https:\/\//i.test(value || '');

export default function HomePageEditor({ request, onNotice }) {
  const [value, setValue] = useState(clone(EMPTY));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    request('/admin/settings').then((result) => {
      if (!alive) return;
      const saved = {};
      (result.settings || []).forEach((row) => {
        saved[row.key] = row.value;
      });
      setValue((current) => ({
        hero: { ...current.hero, ...(saved.hero || {}) },
        promo: { ...current.promo, ...(saved.promo || {}) },
        brandStory: { ...current.brandStory, ...(saved.brandStory || {}) },
        homePage: { ...current.homePage, ...(saved.homePage || {}) },
        logo: { ...current.logo, ...(saved.logo || {}) },
        theme: { ...current.theme, ...(saved.theme || {}) },
      }));
    }).catch((e) => setError(e.message)).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [request]);

  const update = (group, key, next) => setValue((current) => ({ ...current, [group]: { ...current[group], [key]: next } }));

  async function uploadImage(group, field, file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Please choose an image file.'); return; }
    if (file.size > 8 * 1024 * 1024) { setError('Image must be 8MB or smaller.'); return; }
    setUploading(group + field); setError('');
    try {
      const signed = await request('/admin/uploads/signature', { method: 'POST', body: JSON.stringify({ folder: 'homepage' }) });
      const form = new FormData();
      form.append('file', file);
      form.append('api_key', signed.apiKey);
      form.append('timestamp', String(signed.timestamp));
      form.append('folder', signed.folder);
      form.append('signature', signed.signature);
      const response = await fetch('https://api.cloudinary.com/v1_1/' + signed.cloudName + '/image/upload', { method: 'POST', body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || 'Image upload failed.');
      update(group, field, result.secure_url);
    } catch (e) { setError(e.message); }
    finally { setUploading(''); }
  }

  async function save(e) {
    e.preventDefault(); setSaving(true); setError('');
    try {
      const settings = Object.fromEntries(Object.entries(value).map(([key, item]) => [key, item]));
      await request('/admin/settings', { method: 'PATCH', body: JSON.stringify({ settings }) });
      onNotice?.('Homepage content saved. Public storefront settings have been updated.');
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  const imageField = (label, group, field) => (
    <label className="hpe-field hpe-image-field">{label}
      <input type="url" value={value[group][field] || ''} placeholder="https://…" onChange={(e) => update(group, field, e.target.value)} />
      <span className="hpe-upload-row"><input type="file" accept="image/*" disabled={!!uploading} onChange={(e) => { uploadImage(group, field, e.target.files?.[0]); e.target.value = ''; }} /><small>{uploading === group + field ? 'Uploading…' : 'Or upload JPG, PNG or WebP · Max 8MB'}</small></span>
      {safeUrl(value[group][field]) && <img className="hpe-image-preview" src={value[group][field]} alt={label + ' preview'} />}
    </label>
  );

  if (loading) return <section className="admin-panel"><p>Loading homepage settings…</p></section>;

  return <form className="hpe-editor" onSubmit={save}>
    {error && <div className="hpe-error" role="alert">{error}</div>}
    <section className="admin-panel">
      <div className="hpe-heading"><div><h2>Hero section</h2><p>The main campaign area visitors see first.</p></div><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showHero} onChange={(e) => update('homePage', 'showHero', e.target.checked)} /> Show section</label></div>
      <div className="admin-form">
        <label>Headline<input value={value.hero.title} onChange={(e) => update('hero', 'title', e.target.value)} /></label>
        <label>Subtitle<input value={value.hero.subtitle} onChange={(e) => update('hero', 'subtitle', e.target.value)} /></label>
        <label>Button text<input value={value.hero.ctaLabel} onChange={(e) => update('hero', 'ctaLabel', e.target.value)} /></label>
        <label>Button link<input value={value.hero.ctaLink} onChange={(e) => update('hero', 'ctaLink', e.target.value)} placeholder="/new-arrivals" /></label>
        <label>Second button text<input value={value.hero.secondaryLabel} onChange={(e) => update('hero', 'secondaryLabel', e.target.value)} /></label>
        <label>Second button link<input value={value.hero.secondaryLink} onChange={(e) => update('hero', 'secondaryLink', e.target.value)} /></label>
        {imageField('Hero image URL / upload', 'hero', 'imageUrl')}
        <label>Hero image description<input value={value.hero.imageAlt} onChange={(e) => update('hero', 'imageAlt', e.target.value)} /></label>
      </div>
    </section>

    <section className="admin-panel">
      <div className="hpe-heading"><div><h2>Collection section</h2><p>Show or hide the collection tiles and change their heading.</p></div><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showCollections} onChange={(e) => update('homePage', 'showCollections', e.target.checked)} /> Show section</label></div>
      <label className="hpe-field">Section heading<input value={value.homePage.collectionsTitle} onChange={(e) => update('homePage', 'collectionsTitle', e.target.value)} /></label>
      <label className="hpe-toggle hpe-single-toggle"><input type="checkbox" checked={value.homePage.showMenCollection} onChange={(e) => update('homePage', 'showMenCollection', e.target.checked)} /> Show Men collection on homepage</label>
      <label className="hpe-toggle hpe-single-toggle"><input type="checkbox" checked={value.homePage.showKidsCollection} onChange={(e) => update('homePage', 'showKidsCollection', e.target.checked)} /> Show Kids collection on homepage</label>
    </section>

    <section className="admin-panel">
      <div className="hpe-heading"><div><h2>Promotion banner</h2><p>Optional campaign message between product sections.</p></div><label className="hpe-toggle"><input type="checkbox" checked={value.promo.active} onChange={(e) => update('promo', 'active', e.target.checked)} /> Active</label></div>
      <div className="admin-form">
        <label>Title<input value={value.promo.title} onChange={(e) => update('promo', 'title', e.target.value)} /></label>
        <label>Button text<input value={value.promo.ctaLabel} onChange={(e) => update('promo', 'ctaLabel', e.target.value)} /></label>
        <label>Message<input value={value.promo.text} onChange={(e) => update('promo', 'text', e.target.value)} /></label>
        <label>Button link<input value={value.promo.ctaLink} onChange={(e) => update('promo', 'ctaLink', e.target.value)} /></label>
      </div>
    </section>

    <section className="admin-panel">
      <h2>Product sections</h2>
      <div className="hpe-section-setting"><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showNewArrivals} onChange={(e) => update('homePage', 'showNewArrivals', e.target.checked)} /> Show New Arrivals</label><input aria-label="New Arrivals heading" value={value.homePage.newArrivalsTitle} onChange={(e) => update('homePage', 'newArrivalsTitle', e.target.value)} /></div>
      <div className="hpe-section-setting"><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showBestSellers} onChange={(e) => update('homePage', 'showBestSellers', e.target.checked)} /> Show Best Sellers</label><input aria-label="Best Sellers heading" value={value.homePage.bestSellersTitle} onChange={(e) => update('homePage', 'bestSellersTitle', e.target.value)} /></div>
      <div className="hpe-section-setting"><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showFeatured} onChange={(e) => update('homePage', 'showFeatured', e.target.checked)} /> Show Featured</label><input aria-label="Featured heading" value={value.homePage.featuredTitle} onChange={(e) => update('homePage', 'featuredTitle', e.target.value)} /></div>
      <label className="hpe-toggle hpe-single-toggle"><input type="checkbox" checked={value.homePage.showNewsletter} onChange={(e) => update('homePage', 'showNewsletter', e.target.checked)} /> Show newsletter section</label>
    </section>

    <section className="admin-panel">
      <div className="hpe-heading"><div><h2>Brand story</h2><p>Tell customers about your store.</p></div><label className="hpe-toggle"><input type="checkbox" checked={value.homePage.showBrandStory} onChange={(e) => update('homePage', 'showBrandStory', e.target.checked)} /> Show section</label></div>
      <div className="admin-form">
        <label>Heading<input value={value.brandStory.title} onChange={(e) => update('brandStory', 'title', e.target.value)} /></label>
        <label>Button text<input value={value.brandStory.ctaLabel} onChange={(e) => update('brandStory', 'ctaLabel', e.target.value)} /></label>
        <label>Story text<textarea value={value.brandStory.body} onChange={(e) => update('brandStory', 'body', e.target.value)} /></label>
        <label>Button link<input value={value.brandStory.ctaLink} onChange={(e) => update('brandStory', 'ctaLink', e.target.value)} /></label>
        {imageField('Brand story image URL / upload', 'brandStory', 'imageUrl')}
      </div>
    </section>

    <section className="admin-panel">
      <h2>Store logo</h2>
      <div className="admin-form">
        {imageField('Logo image URL / upload', 'logo', 'imageUrl')}
        <label>Logo image description<input value={value.logo.imageAlt} onChange={(e) => update('logo', 'imageAlt', e.target.value)} /></label>
      </div>
      <p className="hpe-help">Leave the logo image empty to use the current text logo.</p>
    </section>

    <section className="admin-panel">
      <h2>Storefront colours</h2>
      <div className="hpe-colours">
        <label>Text / primary<input type="color" value={value.theme.primary} onChange={(e) => update('theme', 'primary', e.target.value)} /></label>
        <label>Accent<input type="color" value={value.theme.accent} onChange={(e) => update('theme', 'accent', e.target.value)} /></label>
        <label>Background<input type="color" value={value.theme.background} onChange={(e) => update('theme', 'background', e.target.value)} /></label>
      </div>
      <p className="hpe-help">These colours are applied to the storefront theme tokens. Existing product and checkout settings are not changed.</p>
    </section>

    <div className="hpe-savebar"><span>Remember to save before leaving this page.</span><button className="admin-primary-btn" disabled={saving || !!uploading}>{saving ? 'Saving…' : 'Save homepage changes'}</button></div>
  </form>;
}
