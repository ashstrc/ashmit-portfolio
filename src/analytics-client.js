import {analyticsEndpoint} from './analytics-config.js';
export const hostedAnalytics=import.meta.env.VITE_STATIC_HOST==='github-pages';
export const visitsEndpoint=analyticsEndpoint(hostedAnalytics,import.meta.env.VITE_ANALYTICS_ORIGIN);
export const analyticsRequestOptions=hostedAnalytics?{credentials:'omit',referrerPolicy:'no-referrer'}:{};
