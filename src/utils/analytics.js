export const trackEvent = (name, data) => {
    try {
        if (typeof window !== 'undefined' && window.umami && typeof window.umami.track === 'function') {
            window.umami.track(name, data);
        }
    } catch {}
};
