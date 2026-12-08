import React from 'react';


import pixelGames from './photos/pixel-games.jpg';
import minimalGlow from './photos/minimal-glow.gif';
import rawnakAgency from './photos/rawnak-agency.png';
import foundationDayGif from './photos/foundation-day.gif';
import summerCollage from './photos/vimeo-summer-collage.jpg';
import igBridgestone from './photos/ig-bridgestone.jpg';
import igUn from './photos/ig-un.jpg';
import igEtlaq from './photos/ig-etlaq.jpg';
import vimeoFoundation from './photos/vimeo-foundation.jpg';
import vimeoRawnk from './photos/vimeo-rawnk.jpg';
import vimeoMarketingBall from './photos/vimeo-marketing-ball.jpg';
import igAce from './photos/ig-ace.jpg';
import vimeoDwd from './photos/vimeo-dwd.jpg';
import igDwd from './photos/ig-dwd.jpg';
import igMakingArt from './photos/ig-making-art.jpg';
import vimeoGame from './photos/vimeo-game.jpg';
import vimeoBaic from './photos/vimeo-baic.jpg';
import padelH from './photos/padel-h.jpg';
import socialPosters from './photos/social-posters-2023.png';
import outOfMyMind from './photos/out-of-my-mind.png';
import transitionPresentation from './photos/transition-presentation.png';
import hours24 from './photos/hours-24.png';
import mowarred from './photos/mowarred.png';
import henkel from './photos/henkel.gif';
import igBillboard1 from './photos/ig-billboard-1.jpg';
import igBillboard2 from './photos/ig-billboard-2.jpg';
import igBillboard3 from './photos/ig-billboard-3.jpg';

// Poster for the second BAIC film, served from the Vimeo thumbnail.
const vimeoBaicX55e = 'https://i.vimeocdn.com/video/2234646969-7206d6c297e1224e8d89b1746f647d63b967a54c0e6422bbd99d00100917e607-d_640';

// Posters for the UN podcast intro and outro films, served from the Vimeo thumbnails.
const vimeoUnIntro = 'https://i.vimeocdn.com/video/2234667824-bcb3202b1583febce2109e82c0eb84601fe7be8711508a2222f6649448c46bc3-d_640';
const vimeoUnOutro = 'https://i.vimeocdn.com/video/2234667686-67fcd61d51eb8fda564cb4752144c27fd217e0a1b27f6c405bfef959bcac8bba-d_640';

// Posters for the two new logo pieces, served from the Vimeo thumbnails.
const vimeoBrief = 'https://i.vimeocdn.com/video/2235062653-b0eba3b39373d1262a9b9fcac6fd9970f587c92fad87f5b4ca7541752b49c436-d_640';
const vimeoBgk = 'https://i.vimeocdn.com/video/2235064028-eb82311e2b1175ba19629c8fc39425648f4d66ed5bb61761f0c96caa9d11860a-d_640';
const vimeoMouled = 'https://i.vimeocdn.com/video/2235074844-a322db91af49cd05a05aeb08c2d78864abb9b2c5493eb24e3265ed377150658c-d_640';

const collage = [
    { src: pixelGames, alt: 'Neon arcade scene from the Pixel Games campaign', h: 210 },
    { src: minimalGlow, alt: 'Glowing planet in a dark minimal scene', h: 260 },
    { src: rawnakAgency, alt: 'Black and white illustrated character', h: 180 },
    { src: foundationDayGif, alt: 'Sepia historical artwork with Arabic script', h: 240 },
    { src: summerCollage, alt: 'Bright yellow collage with flamingos', h: 170 },
    { src: igBridgestone, alt: 'Tyre on a mountain road with Arabic lettering', h: 220 },
];

type Extra = { href: string; label: string; img: string; alt: string };
type Work = { n: string; title: string; cat: string; href: string; link: string; img: string; alt: string; more?: Extra[] };

type Billboard = { n: string; title: string; cat: string; href: string; img: string; alt: string };

const billboards: Billboard[] = [
    { n: '003', title: 'Billboard 01', cat: 'Billboard', href: 'https://www.instagram.com/reel/DeH0U4zIl0K/', img: igBillboard1, alt: 'BAIC billboard over a Cairo street at night, two cars either side of an X' },
    { n: '004', title: 'Billboard 02', cat: 'Billboard', href: 'https://www.instagram.com/reel/DK4M7shIY-b/', img: igBillboard2, alt: 'Sella Heights billboard over a road with traffic' },
    { n: '005', title: 'Billboard 03', cat: 'Billboard', href: 'https://www.instagram.com/reel/DJo9uWpoILI/', img: igBillboard3, alt: 'Red billboard reading Never mind at dusk, cars below' },
];

const billboardBlock = (
    <>
        <div className="ax-section-head ax-subhead">
            <h2 className="ax-section-title">Billboard</h2>
            <span className="ax-count">(003)</span>
        </div>
        {billboards.map((b, i) => (
            <a key={b.n} className={`ax-row ax-row-billboard ${i % 2 ? 'ax-row-alt' : ''}`} href={b.href} target="_blank" rel="noreferrer">
                <span className="ax-row-head">
                    <span className="ax-row-n">({b.n})</span>
                    <span className="ax-row-title">{b.title}</span>
                    <span className="ax-row-meta">{b.cat}</span>
                </span>
                <span className="ax-row-img"><img src={b.img} alt={b.alt} loading="lazy" /></span>
                <span className="ax-row-cta">Watch ↗</span>
            </a>
        ))}
    </>
);

const works: Work[] = [
    {
        n: '001', title: 'Baic', cat: 'Motion graphics', href: 'https://vimeo.com/1251626809', link: 'Watch 1', img: vimeoBaic, alt: 'White BAIC sedan lit against a dark red background',
        more: [{ href: 'https://vimeo.com/1253270651', label: 'Watch 2', img: vimeoBaicX55e, alt: 'BAIC X55e badge glowing on a dark background' }],
    },
    {
        n: '002', title: 'United Nations', cat: 'Commercial', href: 'https://vimeo.com/1169858896', link: 'Watch 1', img: igUn, alt: 'UN emblem on blue, from the 80 years celebration piece',
        more: [
            { href: 'https://vimeo.com/1253286350', label: 'Watch 2', img: vimeoUnIntro, alt: 'Illustrated still of a woman holding cotton, from the UN podcast intro' },
            { href: 'https://vimeo.com/1253286351', label: 'Watch 3', img: vimeoUnOutro, alt: 'United Nations emblem in blue, from the UN podcast outro' },
        ],
    },
    { n: '006', title: 'El Mouled El Nabawy', cat: 'Cultural film', href: 'https://vimeo.com/1253558655', link: 'Watch', img: vimeoMouled, alt: 'Black and white frame of a tanoura dancer spinning in front of a crowd' },
    { n: '007', title: 'Etlaq', cat: 'Product launch', href: 'https://www.instagram.com/reel/DduGRyxIiwt/', link: 'Watch', img: igEtlaq, alt: 'Dashboard over a starry sky, Etlaq launch animation' },
    { n: '008', title: 'Saudi Foundation Day', cat: 'Brand film', href: 'https://vimeo.com/914761392', link: 'Watch', img: vimeoFoundation, alt: 'Aged parchment frame with the year 1789' },
    { n: '009', title: 'El Brief El Mokheef', cat: 'Logo animation', href: 'https://vimeo.com/1253549618', link: 'Watch', img: vimeoBrief, alt: 'Black graffiti-style logo mark on red with white speed lines' },
    { n: '010', title: 'Rawnk', cat: '2D animation', href: 'https://vimeo.com/919043571', link: 'Watch', img: vimeoRawnk, alt: 'Black and white illustrated character' },
    { n: '011', title: 'Bridgestone KSA 75 Years', cat: 'Commercial', href: 'https://www.instagram.com/reel/DPjdELtDIhK/', link: 'Watch', img: igBridgestone, alt: 'Tyre on a mountain road with Arabic lettering' },
    { n: '012', title: 'The Journey of the Marketing Ball', cat: 'Explainer', href: 'https://vimeo.com/948289984', link: 'Watch', img: vimeoMarketingBall, alt: 'Dark interface panels and icons' },
    { n: '013', title: 'ACE, Behind the Process', cat: 'Process film', href: 'https://www.instagram.com/p/DdW4kDMCEc8/', link: 'Watch', img: igAce, alt: 'Dark title card reading ACE Story' },
    { n: '014', title: 'Summer Collage', cat: 'Experiment', href: 'https://vimeo.com/1005568426', link: 'Watch', img: summerCollage, alt: 'Bright yellow collage with flamingos' },
    { n: '015', title: 'dwd Logo Animation', cat: 'Logo animation', href: 'https://vimeo.com/1035888190', link: 'Watch', img: vimeoDwd, alt: 'Pink brushstroke shapes over black' },
    { n: '016', title: 'Art with dwd Agency', cat: 'Brand content', href: 'https://www.instagram.com/p/DJHtgt4Il4A/', link: 'Watch', img: igDwd, alt: 'Collage of padel photos and stickers' },
    { n: '017', title: 'ACE 50 Years', cat: 'Experiment', href: 'https://www.instagram.com/reel/DPtyKtwCHxY/', link: 'Watch', img: igMakingArt, alt: 'Dark frame with a 50 mark' },
    { n: '018', title: 'A Little Game', cat: 'Experiment', href: 'https://vimeo.com/841236568', link: 'Watch', img: vimeoGame, alt: 'Neon game screen reading choose the animal' },
    { n: '019', title: 'BGK Logo Animation', cat: 'Logo animation', href: 'https://vimeo.com/1253551021', link: 'Watch', img: vimeoBgk, alt: 'White letterforms on black, from the BGK logo animation' },
];

const index = [
    { n: '020', title: 'Padel H | Art direction & visualizing', href: 'https://www.behance.net/gallery/211357445/Padel-H-Art-direction-visualizing', img: padelH, alt: 'Padel H brand cover' },
    { n: '021', title: 'Social Media Posters 2023', href: 'https://www.behance.net/gallery/200879987/SOCIAL-MEDIA-POSTERS-2023', img: socialPosters, alt: 'Orange poster with graffiti lettering' },
    { n: '022', title: 'Out of my mind', href: 'https://www.behance.net/gallery/213984133/Out-of-my-mind', img: outOfMyMind, alt: 'Dark occult artwork with a horned figure' },
    { n: '023', title: 'A Minimal Glow Art Experience', href: 'https://www.behance.net/gallery/199038425/A-Minimal-Glow-Art-Experience', img: minimalGlow, alt: 'Glowing planet in a dark scene' },
    { n: '024', title: 'A Journey with Rawnak Agency', href: 'https://www.behance.net/gallery/196881493/A-JOURNEY-WITH-RAWNAK-AGENCY', img: rawnakAgency, alt: 'Black and white illustrated cover' },
    { n: '025', title: 'Transition Presentation Video', href: 'https://www.behance.net/gallery/197283287/Transition-presentation-video', img: transitionPresentation, alt: 'Snowy forest from above' },
    { n: '026', title: 'Foundation Day Video', href: 'https://www.behance.net/gallery/194716759/Foundation-Day-Video', img: foundationDayGif, alt: 'Sepia historical map artwork' },
    { n: '027', title: 'Pixel Games Campaign', href: 'https://www.behance.net/gallery/191324921/Pixel-Games-Campaign', img: pixelGames, alt: 'Neon arcade scene' },
    { n: '028', title: '24 Hours Campaign', href: 'https://www.behance.net/gallery/198392839/24-Hours-Campaign', img: hours24, alt: 'Blue cover with 24 Hours lettering' },
    { n: '029', title: 'Mowarred Campain', href: 'https://www.behance.net/gallery/197351197/Mowarred-Campain', img: mowarred, alt: 'Illustrated man at a desk' },
    { n: '030', title: 'Re Animation Henkel', href: 'https://www.behance.net/gallery/159058043/Re-Animation-Henkel', img: henkel, alt: 'Dark frame with a red square' },
];

const facts = [
    { k: 'Based in', v: 'Cairo, Egypt' },
    { k: 'Experience', v: '7+ years across Basmah Agency, Rawnk Agency, A Deal We Do, Nineteen84 Management, Bohemians Geeks and freelance' },
    { k: 'Focus', v: 'Motion graphics design, animation, art direction, video editing, AI video generation' },
    { k: 'Open to', v: 'Freelance and full-time work' },
    { k: 'Clients', v: 'United Nations, Bridgestone KSA, Henkel, Saudi Foundation Day, Etlaq, dwd Creative Agency, Padel H, Pixel Games' },
    { k: 'Education', v: 'Bachelor of Laws, Al-Azhar University, 2018 - 2022' },
    { k: 'Languages', v: 'Arabic (native), English (professional working proficiency)' },
];

export function App() {
    return (
        <main className="page">
            <div className="ax-topbar">
                <span>Bahaa Atia©</span>
                <span className="ax-topbar-mid">Motion Designer &amp; AI Video Generator</span>
                <span>Cairo, EG</span>
            </div>

            <div className="ax-collage" aria-label="Frames from selected work">
                {collage.map((c) => (
                    <img key={c.alt} src={c.src} alt={c.alt} style={{ height: c.h }} loading="lazy" />
                ))}
            </div>

            <header className="ax-hero">
                <p className="ax-hero-kicker">motion designer &amp; AI video generator</p>
                <h1 className="ax-wordmark">Bahaa<br />Atia<sup className="ax-reg">©</sup></h1>
                <div className="ax-intro">
                    <p className="ax-micro">Bahaa Atia©</p>
                    <p className="ax-intro-text">
                        A senior motion designer partnering with brands and agencies to create
                        distinctive work through design, movement, AI video generation and creative experimentation.
                    </p>
                </div>
            </header>

            <section className="ax-section">
                <div className="ax-section-head">
                    <h2 className="ax-section-title">Selected works</h2>
                    <span className="ax-count">(016)</span>
                </div>
                {works.map((w, i) => (
                    <React.Fragment key={w.n}>
                    {w.more ? (
                        <div key={w.n} className={`ax-row ax-row-multi ${i % 2 ? 'ax-row-alt' : ''}`}>
                            <div className="ax-row-head">
                                <span className="ax-row-n">({w.n})</span>
                                <a className="ax-row-title" href={w.href} target="_blank" rel="noreferrer">{w.title}</a>
                                <span className="ax-row-meta">{w.cat}</span>
                            </div>
                            <div className="ax-row-films">
                                <a className="ax-row-film" href={w.href} target="_blank" rel="noreferrer">
                                    <span className="ax-row-img"><img src={w.img} alt={w.alt} loading="lazy" /></span>
                                    <span className="ax-row-cta">{w.link} ↗</span>
                                </a>
                                {w.more.map((m) => (
                                    <a key={m.href} className="ax-row-film" href={m.href} target="_blank" rel="noreferrer">
                                        <span className="ax-row-img"><img src={m.img} alt={m.alt} loading="lazy" /></span>
                                        <span className="ax-row-cta">{m.label} ↗</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <a key={w.n} className={`ax-row ${i % 2 ? 'ax-row-alt' : ''}`} href={w.href} target="_blank" rel="noreferrer">
                            <span className="ax-row-head">
                                <span className="ax-row-n">({w.n})</span>
                                <span className="ax-row-title">{w.title}</span>
                                <span className="ax-row-meta">{w.cat}</span>
                            </span>
                            <span className="ax-row-img"><img src={w.img} alt={w.alt} loading="lazy" /></span>
                            <span className="ax-row-cta">{w.link} ↗</span>
                        </a>
                    )}
                    {i === 1 && billboardBlock}
                    </React.Fragment>
                ))}
            </section>

            <section className="ax-section">
                <div className="ax-section-head">
                    <h2 className="ax-section-title">Behance index</h2>
                    <span className="ax-count">(011)</span>
                </div>
                {index.map((p) => (
                    <a key={p.n} className="ax-idx" href={p.href} target="_blank" rel="noreferrer">
                        <span className="ax-row-n">({p.n})</span>
                        <span className="ax-idx-thumb"><img src={p.img} alt={p.alt} loading="lazy" /></span>
                        <span className="ax-idx-title">{p.title}</span>
                        <span className="ax-idx-go">↗</span>
                    </a>
                ))}
            </section>

            <section className="ax-section ax-about">
                <div className="ax-section-head">
                    <h2 className="ax-section-title">About</h2>
                </div>
                <p className="ax-about-line">Motion graphic designer and AI video generator with 7+ years of experience crafting brand films, campaign animation and social media content for international and regional clients.</p>
                <div className="ax-facts">
                    {facts.map((f) => (
                        <div key={f.k} className="ax-fact">
                            <span className="ax-micro">{f.k}</span>
                            <span className="ax-fact-v">{f.v}</span>
                        </div>
                    ))}
                </div>
            </section>

            <a className="ax-talk" href="https://wa.me/201011892745" target="_blank" rel="noreferrer">
                <span className="ax-micro">Message me directly, fastest way is WhatsApp</span>
                <span className="ax-talk-big">Let&rsquo;s talk ↗</span>
            </a>

            <footer className="ax-footer">
                <span>© 2026 Bahaa Atia</span>
                <span className="ax-footer-links">
                    <a href="https://www.behance.net/bahaaatia" target="_blank" rel="noreferrer">Behance</a>|
                    <a href="https://vimeo.com/user119618855" target="_blank" rel="noreferrer">Vimeo</a>|
                    <a href="https://www.instagram.com/bahaa_atia_/" target="_blank" rel="noreferrer">Instagram</a>
                </span>
            </footer>
            <p className="closing">30 pieces, work checked 29 Nov 2026. Videos open on Vimeo and Instagram; projects open on Behance.</p>
        </main>
    );
}
