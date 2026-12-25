const META_PIXEL_ID = "1320569916265124";
const META_SCRIPT_ID = "property-law-meta-pixel";
const GTM_SCRIPT_ID = "property-law-google-tag-manager";
const CLARITY_PROJECT_ID = "wzlgdnsk8k";
const CLARITY_SCRIPT_ID = "property-law-microsoft-clarity";

const getWindow = () => (typeof window === "undefined" ? null : window);

export const trackEvent = (eventName, properties = {}, metaEventName) => {
  const browser = getWindow();
  if (!browser) return;

  browser.dataLayer = browser.dataLayer || [];
  browser.dataLayer.push({ event: eventName, ...properties });

  if (typeof browser.fbq === "function" && metaEventName) {
    browser.fbq("track", metaEventName, properties);
  } else if (browser.fbq?.queue && metaEventName) {
    browser.fbq.queue.push(["track", metaEventName, properties]);
  }
};

export const initializeTracking = () => {
  const browser = getWindow();
  if (!browser) return;

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  if (/^GTM-[A-Z0-9]{4,12}$/.test(gtmId || "") && !document.getElementById(GTM_SCRIPT_ID)) {
    browser.dataLayer = browser.dataLayer || [];
    browser.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = GTM_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
    document.head.appendChild(script);
  }

  if (!browser.clarity) {
    const clarity = function (...args) {
      clarity.q.push(args);
    };
    clarity.q = [];
    browser.clarity = clarity;
  }

  if (!document.getElementById(CLARITY_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = CLARITY_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
    document.head.appendChild(script);
  }

  if (document.getElementById(META_SCRIPT_ID)) return;
  const fbq = browser.fbq || function (...args) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  };
  fbq.queue = fbq.queue || [];
  fbq.loaded = false;
  fbq.version = "2.0";
  fbq.push = fbq;
  browser.fbq = fbq;
  browser._fbq = browser._fbq || fbq;
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");

  const script = document.createElement("script");
  script.id = META_SCRIPT_ID;
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
};

