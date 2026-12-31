import { siteUrl } from '@/lib/siteUrl';
export default () => ({ rules: { userAgent: '*', disallow: '/admin' }, sitemap: siteUrl + '/sitemap.xml' });
