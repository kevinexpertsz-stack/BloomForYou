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
    { tx: '-145px', ty: '-30px', scale: 0.9, rot: '-65deg', color: '#FFC8DD', delay: '0.05s' },
    { tx: '150px', ty: '-25px', scale: 1.15, rot: '58deg', color: 'var(--color-primary)', delay: '0.02s' },
    { tx: '-95px', ty: '95px', scale: 1.0, rot: '-120deg', color: 'var(--color-accent)', delay: '0.06s' },
    { tx: '105px', ty: '90px', scale: 0.95, rot: '115deg', color: '#FDE2A6', delay: '0.04s' },
    { tx: '-40px', ty: '-150px', scale: 1.2, rot: '-15deg', color: 'var(--color-accent)', delay: '0.01s' },
    { tx: '45px', ty: '-145px', scale: 1.05, rot: '22deg', color: 'var(--color-primary)', delay: '0.05s' },
    { tx: '-130px', ty: '40px', scale: 0.85, rot: '-90deg', color: 'var(--color-primary)', delay: '0.07s' },
    { tx: '135px', ty: '45px', scale: 0.9, rot: '95deg', color: 'var(--color-accent)', delay: '0.03s' },
    { tx: '-15px', ty: '130px', scale: 1.0, rot: '165deg', color: '#FFC8DD', delay: '0.06s' },
    { tx: '30px', ty: '125px', scale: 0.85, rot: '-155deg', color: 'var(--color-primary)', delay: '0.04s' }
];

const PEEK_CORNERS = [
    { top: '-42px', left: '-38px', rot: '-22deg', size: 102 },
    { top: '-40px', right: '-38px', rot: '20deg', size: 98 },
    { bottom: '-38px', left: '-36px', rot: '-16deg', size: 98 },
    { bottom: '-42px', right: '-36px', rot: '24deg', size: 102 }
];

const AMBIENT_BLOOMS = [
    { top: '7%', left: '6%', rot: '-18deg', size: 90 },
    { top: '10%', right: '7%', rot: '16deg', size: 86 },
    { bottom: '9%', left: '8%', rot: '14deg', size: 88 },
    { bottom: '8%', right: '6%', rot: '-15deg', size: 92 }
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

const RibbonBow = () => (
    <div style={{
        position: 'absolute',
        top: '-24px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '92px',
        height: '44px',
        pointerEvents: 'none',
        zIndex: 6,
        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))'
    }}>
        <svg viewBox="0 0 120 56" width="100%" height="100%" aria-hidden="true">
            <path d="M60 28 C38 6, 12 8, 18 26 C22 38, 44 34, 60 28 Z" fill="var(--color-primary)" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <path d="M60 28 C82 6, 108 8, 102 26 C98 38, 76 34, 60 28 Z" fill="var(--color-accent)" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <path d="M54 30 L34 52 L45 48 L50 54 L60 32 Z" fill="var(--color-primary)" opacity="0.92" />
            <path d="M66 30 L86 52 L75 48 L70 54 L60 32 Z" fill="var(--color-accent)" opacity="0.92" />
            <circle cx="60" cy="28" r="10" fill="var(--color-accent)" stroke="rgba(255,255,255,0.8)" strokeWidth="2" />
        </svg>
    </div>
);

const WrapPanel = ({ side, opening, blooms }) => {
    const isLeft = side === 'left';
    const panelBlooms = isLeft ? [blooms[0], blooms[2]] : [blooms[1], blooms[3]];
    const panelPos = isLeft ? [AMBIENT_BLOOMS[0], AMBIENT_BLOOMS[2]] : [AMBIENT_BLOOMS[1], AMBIENT_BLOOMS[3]];

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            bottom: 0,
            [isLeft ? 'left' : 'right']: 0,
            width: '50%',
            backgroundColor: 'var(--color-bg)',
            backgroundImage: isLeft
                ? 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 26%, white) 0%, color-mix(in srgb, var(--color-accent) 22%, white) 55%, color-mix(in srgb, var(--color-primary) 30%, white) 100%)'
                : 'linear-gradient(225deg, color-mix(in srgb, var(--color-primary) 26%, white) 0%, color-mix(in srgb, var(--color-accent) 22%, white) 55%, color-mix(in srgb, var(--color-primary) 30%, white) 100%)',
            transform: opening ? `translateX(${isLeft ? '-105%' : '105%'})` : 'translateX(0)',
            transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
            overflow: 'hidden',
            zIndex: 1
        }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url("/Background 1.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: isLeft ? 'left center' : 'right center',
                opacity: 0.38,
                mixBlendMode: 'multiply',
                pointerEvents: 'none'
            }} />

            {panelBlooms.map((flowerId, idx) => {
                const pos = panelPos[idx];
                if (!flowerId) return null;
                return (
                    <img
                        key={`${side}-${idx}`}
                        src={`/flowers/${flowerId}.png`}
                        alt=""
                        draggable={false}
                        className="reveal-pulse"
                        style={{
                            position: 'absolute',
                            top: pos.top,
                            bottom: pos.bottom,
                            left: pos.left,
                            right: pos.right,
                            width: `${pos.size}px`,
                            height: `${pos.size}px`,
                            objectFit: 'contain',
                            rotate: pos.rot,
                            opacity: 0.72,
                            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.12))',
                            pointerEvents: 'none'
                        }}
                    />
                );
            })}

            <div style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                [isLeft ? 'right' : 'left']: 0,
                width: '14px',
                background: 'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 85%, white), var(--color-accent))',
                boxShadow: isLeft ? '-2px 0 10px rgba(0,0,0,0.08)' : '2px 0 10px rgba(0,0,0,0.08)',
                borderLeft: isLeft ? '1px solid rgba(255,255,255,0.6)' : 'none',
                borderRight: !isLeft ? '1px solid rgba(255,255,255,0.6)' : 'none'
            }} />

            <div style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '28px',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 88%, white) 0%, var(--color-accent) 55%, color-mix(in srgb, var(--color-primary) 80%, black) 100%)',
                borderTop: '1px solid rgba(255,255,255,0.65)',
                borderBottom: '1px solid rgba(255,255,255,0.65)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.1)'
            }} />
        </div>
    );
};

const BouquetRevealOverlay = ({ recipient, sender, theme, flowers = [], isLoading, onReveal }) => {
    const [opening, setOpening] = useState(false);
    const [fadingOut, setFadingOut] = useState(false);
    const themeIcon = THEME_ICONS[theme] || THEME_ICONS.default;

    const fallbackFlowers = ['1-Rose', '1-Peony', '3-Sunflower', '4-Hydragea'];
    const peekBlooms = [0, 1, 2, 3].map(i => flowers[i % flowers.length] || fallbackFlowers[i]);

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, []);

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
                opacity: fadingOut ? 0 : 1,
                transition: 'opacity 0.3s ease',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                overflow: 'hidden',
                outline: 'none'
            }}
        >
            {opening && <PetalBurst />}

            <WrapPanel side="left" opening={opening} blooms={peekBlooms} />
            <WrapPanel side="right" opening={opening} blooms={peekBlooms} />

            <div style={{
                position: 'relative',
                zIndex: 3,
                maxWidth: '340px',
                width: '88%',
                transform: opening ? 'scale(0.72)' : 'scale(1)',
                opacity: opening ? 0 : 1,
                transition: 'transform 0.38s ease, opacity 0.32s ease'
            }}>
                {peekBlooms.map((flowerId, idx) => {
                    const corner = PEEK_CORNERS[idx];
                    return (
                        <img
                            key={`peek-${idx}`}
                            src={`/flowers/${flowerId}.png`}
                            alt=""
                            draggable={false}
                            style={{
                                position: 'absolute',
                                top: corner.top,
                                bottom: corner.bottom,
                                left: corner.left,
                                right: corner.right,
                                width: `${corner.size}px`,
                                height: `${corner.size}px`,
                                objectFit: 'contain',
                                rotate: corner.rot,
                                filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.16))',
                                pointerEvents: 'none',
                                zIndex: 1
                            }}
                        />
                    );
                })}

                <div style={{
                    position: 'relative',
                    zIndex: 2,
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '2.2rem 2rem 1.85rem',
                    textAlign: 'center',
                    boxShadow: '0 18px 45px rgba(0,0,0,0.14)',
                    border: '2px solid var(--color-primary)',
                    outline: '1.5px dashed color-mix(in srgb, var(--color-accent) 45%, transparent)',
                    outlineOffset: '-10px'
                }}>
                    <RibbonBow />

                    <p style={{
                        fontFamily: 'var(--font-title)',
                        fontSize: '1.35rem',
                        color: 'var(--color-primary)',
                        margin: '0 0 0.45rem',
                        opacity: 0.95
                    }}>
                        BloomsForYou
                    </p>

                    <div className="reveal-pulse" style={{ marginBottom: '0.55rem' }}>
                        <img src={themeIcon} alt="" style={{ width: '56px', height: '56px', objectFit: 'contain' }} />
                    </div>

                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-text-light)', margin: '0 0 0.35rem' }}>
                        Fresh Blooms Delivery
                    </p>

                    <h3 style={{ fontFamily: 'var(--font-caveat)', fontSize: '2.15rem', color: 'var(--color-accent)', margin: '0 0 0.2rem', fontWeight: 'normal', lineHeight: 1.15 }}>
                        {recipient ? `For ${recipient}` : 'For You'}
                    </h3>

                    {sender && (
                        <p style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.35rem', color: 'var(--color-text)', opacity: 0.78, margin: '0 0 1.05rem' }}>
                            From {sender}
                        </p>
                    )}

                    <span style={{
                        display: 'inline-block',
                        marginTop: sender ? '0' : '0.85rem',
                        padding: '0.72rem 1.75rem',
                        borderRadius: '50px',
                        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)',
                        color: 'white',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        letterSpacing: '1.3px',
                        textTransform: 'uppercase',
                        boxShadow: '0 6px 16px rgba(0,0,0,0.12)'
                    }}>
                        {opening && isLoading ? 'Loading...' : 'Tap to Unwrap'}
                    </span>
                </div>
            </div>
        </div>
    );

    return typeof document !== 'undefined' ? createPortal(overlay, document.body) : overlay;
};

export default BouquetRevealOverlay;
