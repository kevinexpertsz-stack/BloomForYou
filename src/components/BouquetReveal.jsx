import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export const REVEAL_MODES = ['envelope', 'bouquet-first', 'ribbon', 'bloom'];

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

export const SealedNoteCard = ({ recipient, theme, isLoading, onReveal }) => {
    const [opening, setOpening] = useState(false);
    const themeIcon = THEME_ICONS[theme] || THEME_ICONS.default;

    useEffect(() => {
        if (!opening || isLoading) return;
        const timer = setTimeout(() => {
            onReveal('bouquet-first');
        }, 460);
        return () => clearTimeout(timer);
    }, [opening, isLoading, onReveal]);

    const handleTap = () => {
        if (opening) return;
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(20);
        }
        setOpening(true);
    };

    return (
        <div style={{ position: 'relative', width: '100%' }}>
            {opening && <PetalBurst />}
            <button
                type="button"
                onClick={handleTap}
                style={{
                    width: '100%',
                    minHeight: '280px',
                    backgroundColor: 'white',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-md)',
                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                    border: '2px dashed var(--color-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
                    transform: opening ? 'scale(1.04) rotateX(18deg)' : 'scale(1)',
                    opacity: opening ? 0 : 1
                }}
            >
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '6px',
                    background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent), var(--color-primary))'
                }} />
                <div className="reveal-pulse" style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-bg)',
                    border: '2px solid var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <img src={themeIcon} alt="" style={{ width: '44px', height: '44px', objectFit: 'contain' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.9rem', color: 'var(--color-accent)', lineHeight: 1.2 }}>
                    {recipient ? `A note for ${recipient}` : 'A note just for you'}
                </div>
                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.6rem 1.35rem',
                    borderRadius: '50px',
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    {isLoading && opening ? 'Opening...' : 'Tap to Read Note'}
                </span>
            </button>
        </div>
    );
};

const BouquetRevealOverlay = ({ mode, recipient, sender, theme, isLoading, onReveal }) => {
    const [opening, setOpening] = useState(false);
    const [fadingOut, setFadingOut] = useState(false);
    const themeIcon = THEME_ICONS[theme] || THEME_ICONS.default;

    const durationMap = {
        envelope: 950,
        ribbon: 800,
        bloom: 680
    };

    useEffect(() => {
        if (!opening || isLoading) return;
        const animTime = durationMap[mode] || 750;
        const fadeTimer = setTimeout(() => {
            setFadingOut(true);
        }, animTime - 260);
        const doneTimer = setTimeout(() => {
            onReveal(mode);
        }, animTime);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(doneTimer);
        };
    }, [opening, isLoading, mode, onReveal]);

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
            aria-label="Open bouquet reveal"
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
                backgroundColor: mode === 'ribbon' ? 'transparent' : 'rgba(251, 249, 250, 0.78)',
                backdropFilter: mode === 'ribbon' ? (opening ? 'none' : 'blur(6px)') : 'blur(12px)',
                WebkitBackdropFilter: mode === 'ribbon' ? (opening ? 'none' : 'blur(6px)') : 'blur(12px)',
                opacity: fadingOut ? 0 : 1,
                transition: 'opacity 0.3s ease',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                overflow: 'hidden',
                outline: 'none'
            }}
        >
            {opening && <PetalBurst />}

            {mode === 'envelope' && (
                <div style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '370px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '1.45 / 1',
                        perspective: '1000px'
                    }}>
                        {opening && (
                            <div
                                className="note-slide-up"
                                style={{
                                    position: 'absolute',
                                    left: '8%',
                                    right: '8%',
                                    top: '14%',
                                    bottom: '18%',
                                    backgroundColor: 'white',
                                    borderRadius: '14px',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '1rem',
                                    zIndex: 2,
                                    opacity: 0
                                }}
                            >
                                <img src={themeIcon} alt="" style={{ width: '44px', height: '44px', objectFit: 'contain', marginBottom: '0.35rem' }} />
                                <p style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.5rem', color: 'var(--color-accent)', margin: 0 }}>
                                    {recipient ? `Dear ${recipient},` : 'For You,'}
                                </p>
                            </div>
                        )}

                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: '#fff',
                            borderRadius: '18px',
                            border: '2px solid var(--color-primary)',
                            boxShadow: 'var(--shadow-lg)',
                            overflow: 'hidden',
                            zIndex: 1
                        }}>
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, var(--color-bg) 100%)'
                            }} />
                        </div>

                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '18px',
                            overflow: 'hidden',
                            zIndex: 3,
                            pointerEvents: 'none'
                        }}>
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: '65%',
                                backgroundColor: 'var(--color-bg)',
                                clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                                borderTop: '1px solid rgba(0,0,0,0.06)'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundColor: 'rgba(255,255,255,0.55)',
                                clipPath: 'polygon(0 0, 50% 52%, 0 100%)'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundColor: 'rgba(255,255,255,0.45)',
                                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)'
                            }} />
                        </div>

                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '58%',
                            transformOrigin: 'top center',
                            transform: opening ? 'rotateX(-175deg)' : 'rotateX(0deg)',
                            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                            zIndex: opening ? 1 : 4,
                            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.08))'
                        }}>
                            <div style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: 'white',
                                clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                                borderTopLeftRadius: '18px',
                                borderTopRightRadius: '18px',
                                border: '2px solid var(--color-primary)'
                            }} />
                        </div>

                        <div
                            className={opening ? 'wax-break' : 'reveal-pulse'}
                            style={{
                                position: 'absolute',
                                top: '53%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '62px',
                                height: '62px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--color-accent)',
                                border: '3px solid white',
                                boxShadow: '0 6px 18px rgba(0,0,0,0.16)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 5
                            }}
                        >
                            <img src={themeIcon} alt="" style={{ width: '36px', height: '36px', objectFit: 'contain', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.18))' }} />
                        </div>
                    </div>

                    <div style={{ marginTop: '1.75rem', textAlign: 'center' }}>
                        <p style={{ fontFamily: 'var(--font-caveat)', fontSize: '2rem', color: 'var(--color-text)', margin: '0 0 0.35rem' }}>
                            {recipient ? `For ${recipient}` : 'A Bouquet For You'}
                        </p>
                        <p style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            color: 'var(--color-primary)',
                            margin: 0
                        }}>
                            {opening ? (isLoading ? 'Loading blooms...' : 'Opening letter...') : 'Tap envelope to open'}
                        </p>
                    </div>
                </div>
            )}

            {mode === 'ribbon' && (
                <>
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
                            Tap to Unwrap
                        </span>
                    </div>
                </>
            )}

            {mode === 'bloom' && (
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '2.4rem 2rem',
                    maxWidth: '360px',
                    width: '92%',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow-lg)',
                    borderTop: '5px solid var(--color-primary)',
                    transform: opening ? 'scale(1.12)' : 'scale(1)',
                    opacity: opening ? 0 : 1,
                    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease'
                }}>
                    <div style={{
                        width: '88px',
                        height: '88px',
                        margin: '0 auto 1rem',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-bg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
                        transform: opening ? 'scale(1.35) rotate(24deg)' : 'scale(1)',
                        transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}>
                        <img
                            src={themeIcon}
                            alt=""
                            className={opening ? '' : 'reveal-pulse'}
                            style={{ width: '58px', height: '58px', objectFit: 'contain' }}
                        />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-caveat)', fontSize: '2rem', color: 'var(--color-accent)', margin: '0 0 0.5rem', fontWeight: 'normal', lineHeight: 1.2 }}>
                        {recipient ? `Someone picked blooms for ${recipient}` : 'Someone picked blooms for you'}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', margin: '0 0 1.4rem' }}>
                        A forever bouquet is waiting inside.
                    </p>
                    <span style={{
                        display: 'inline-block',
                        padding: '0.75rem 1.75rem',
                        borderRadius: '50px',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        {opening && isLoading ? 'Loading...' : 'Tap to Bloom'}
                    </span>
                </div>
            )}
        </div>
    );

    return typeof document !== 'undefined' ? createPortal(overlay, document.body) : overlay;
};

export default BouquetRevealOverlay;
