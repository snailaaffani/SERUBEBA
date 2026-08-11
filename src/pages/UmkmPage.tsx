import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import siteContent from '../data/site-content.json';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';

type SiteContent = typeof siteContent;

export function UmkmPage() {
  const { id } = useParams<{ id: string }>();
  const [scrolled, setScrolled] = useState(false);
  const content = siteContent as any;

  useEffect(() => {
    window.scrollTo(0, 0);
    const updateScrolled = () => setScrolled(window.scrollY > 60);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrolled);
    };
  }, []);

  const card = content.umkm.cards.find((item: any) => item.id === id);

  return (
    <>
      <SiteHeader
        navItems={content.nav.map((nav: { href: string; label: string }) => ({ ...nav, href: `/#${nav.href.split('#')[1]}` }))}
        scrolled={scrolled}
        brand={<>{content.footer.brand.split(' ')[0]} <span>{content.footer.brand.split(' ')[1]}</span></>}
      />

      <main className="content-section content-section--light" style={{ minHeight: '100vh', paddingTop: '160px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
            <Link
              to="/#umkm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--ocean)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', fontWeight: 600 }}
            >
              <span style={{ fontSize: '1.2rem' }}>←</span> Kembali ke UMKM
            </Link>
          </div>

          {card ? (
            <article className="reveal visible">
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="section-title" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', color: 'var(--ocean)', marginBottom: '20px' }}>
                  {card.title}
                </h1>
              </div>

              <img src={card.image} alt={card.title} style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '24px', marginBottom: '60px', boxShadow: 'var(--shadow)' }} />

              <div style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'rgba(13, 27, 40, 0.85)', whiteSpace: 'pre-wrap' }}>
                <p>{card.desc}</p>
                <p style={{ marginTop: '1.6rem' }}>{card.content ?? 'Informasi detail mengenai produk ini akan tersedia segera.'}</p>
              </div>
            </article>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--ocean)' }}>
              <h2 className="section-title">Halaman tidak ditemukan</h2>
              <p>Produk UMKM yang dipilih tidak tersedia.</p>
            </div>
          )}
        </div>
      </main>

      <SiteFooter brand={content.footer.brand} desc={content.footer.desc} columns={content.footer.columns} copy={content.footer.copy} />
    </>
  );
}

export default UmkmPage;
