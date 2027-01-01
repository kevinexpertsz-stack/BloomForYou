import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const THEME_ICONS = {
    default: '/Main.png',
    sunflower: '/Main 2.png',
    blueflower: '/Main 3.png',
    orchid: '/Main 4.png',
    alstromeria: '/Main 5.png',
    ranuculus: '/Main 6.png'
};

const PETAL_VECTORS = [
    { tx: '-110px', ty: '-120px', scale: 1.1, rot: '-35deg', color: 'var(--color-primary)', delay: '0s' },
    { tx: '115px', ty: '-115px', scale: 1.0, rot: '42deg', color: 'var(--color-accent)', delay: '0.03s' },
    { tx: '-145px', ty: '-30px', scale: 0.9, rot: '-65deg', color: 'var(--color-secondary)', delay: '0.05s' },
    { tx: '150px', ty: '-25px', scale: 1.15, rot: '58deg', color: 'var(--color-primary)', delay: '0.02s' },
    { tx: '-95px', ty: '95px', scale: 1.0, rot: '-120deg', color: 'var(--color-accent)', delay: '0.06s' },
    { tx: '105px', ty: '90px', scale: 0.95, rot: '115deg', color: 'var(--color-secondary)', delay: '0.04s' },
    { tx: '-40px', ty: '-150px', scale: 1.2, rot: '-15deg', color: 'var(--color-accent)', delay: '0.01s' },
    { tx: '45px', ty: '-145px', scale: 1.05, rot: '22deg', color: 'var(--color-primary)', delay: '0.05s' },
    { tx: '-130px', ty: '40px', scale: 0.85, rot: '-90deg', color: 'var(--color-primary)', delay: '0.07s' },
    { tx: '135px', ty: '45px', scale: 0.9, rot: '95deg', color: 'var(--color-accent)', delay: '0.03s' },
    { tx: '-15px', ty: '130px', scale: 1.0, rot: '165deg', color: 'var(--color-secondary)', delay: '0.06s' },
    { tx: '30px', ty: '125px', scale: 0.85, rot: '-155deg', color: 'var(--color-primary)', delay: '0.04s' }
];

export const PetalBurst = () => {
    const content = (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {PETAL_VECTORS.map((p, i) => (
                <span
                    key={i}
                    style={{
                        position: 'absolute',
                        width: '14px',
                        height: '20px',
                        borderRadius: '60% 60% 50% 50%',
                        backgroundColor: p.color,
                        opacity: 0,
                        '--tx': p.tx,
                        '--ty': p.ty,
                        '--scale': p.scale,
                        rotate: p.rot,
                        animation: `burstPetal 0.95s cubic-bezier(0.16, 1, 0.3, 1) ${p.delay} forwards`,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
                    }}
                />
            ))}
        </div>
    );
    return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};

const BouquetRevealOverlay = ({ recipient, sender, theme, isLoading, onReveal }) => {
    const [opening, setOpening] = useState(false);
    const [fadingOut, setFadingOut] = useState(false);
    const themeIcon = THEME_ICONS[theme] || THEME_ICONS.default;

    useEffect(() => {
        if (!opening || isLoading) return;
        const fadeTimer = setTimeout(() => {
            setFadingOut(true);
        }, 540);
        const doneTimer = setTimeout(() => {
            onReveal();
        }, 800);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(doneTimer);
        };
    }, [opening, isLoading, onReveal]);

    const handleTap = () => {
        if (opening) return;
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(25);
        }
        setOpening(true);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTap();
        }
    };

    const overlay = (
        <div
            role="button"
            tabIndex={0}
            aria-label="Unwrap bouquet"
            onClick={handleTap}
            onKeyDown={handleKeyDown}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1200,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                cursor: opening ? 'default' : 'pointer',
                backgroundColor: 'transparent',
                backdropFilter: opening ? 'none' : 'blur(6px)',
                WebkitBackdropFilter: opening ? 'none' : 'blur(6px)',
                opacity: fadingOut ? 0 : 1,
                transition: 'opacity 0.3s ease',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                overflow: 'hidden',
                outline: 'none'
            }}
        >
            {opening && <PetalBurst />}

            <div style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                width: '50%',
                backgroundColor: 'var(--color-bg)',
                backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, var(--color-bg) 100%)',
                borderRight: '2px solid rgba(0,0,0,0.05)',
                transform: opening ? 'translateX(-105%)' : 'translateX(0)',
                transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 1
            }}>
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    right: 0,
                    height: '18px',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'var(--color-primary)',
                    opacity: 0.85
                }} />
            </div>

            <div style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                right: 0,
                width: '50%',
                backgroundColor: 'var(--color-bg)',
                backgroundImage: 'linear-gradient(225deg, rgba(255,255,255,0.7) 0%, var(--color-bg) 100%)',
                borderLeft: '2px solid rgba(0,0,0,0.05)',
                transform: opening ? 'translateX(105%)' : 'translateX(0)',
                transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 1
            }}>
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    right: 0,
                    height: '18px',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'var(--color-primary)',
                    opacity: 0.85
                }} />
            </div>

            <div style={{
                position: 'relative',
                zIndex: 2,
                backgroundColor: 'white',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem 2.25rem',
                maxWidth: '340px',
                width: '90%',
                textAlign: 'center',
                boxShadow: 'var(--shadow-lg)',
                border: '2px solid var(--color-primary)',
                transform: opening ? 'scale(0.7)' : 'scale(1)',
                opacity: opening ? 0 : 1,
                transition: 'transform 0.38s ease, opacity 0.32s ease'
            }}>
                <div className="reveal-pulse" style={{ marginBottom: '0.65rem' }}>
                    <img src={themeIcon} alt="" style={{ width: '58px', height: '58px', objectFit: 'contain' }} />
                </div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-text-light)', margin: '0 0 0.4rem' }}>
                    Fresh Blooms Delivery
                </p>
                <h3 style={{ fontFamily: 'var(--font-caveat)', fontSize: '2.1rem', color: 'var(--color-accent)', margin: '0 0 0.3rem', fontWeight: 'normal' }}>
                    {recipient ? `For ${recipient}` : 'For You'}
                </h3>
                {sender && (
                    <p style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.35rem', color: 'var(--color-text-light)', margin: '0 0 1.1rem' }}>
                        From {sender}
                    </p>
                )}
                <span style={{
                    display: 'inline-block',
                    marginTop: sender ? '0' : '0.85rem',
                    padding: '0.65rem 1.5rem',
                    borderRadius: '50px',
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase'
                }}>
                    {opening && isLoading ? 'Loading...' : 'Tap to Unwrap'}
                </span>
            </div>
        </div>
    );

    return typeof document !== 'undefined' ? createPortal(overlay, document.body) : overlay;
};

export default BouquetRevealOverlay;
