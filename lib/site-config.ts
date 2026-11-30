export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://farukyilmaz.com').replace(
    /\/$/,
    ''
  );

export const SITE_NAME = 'Faruk Yılmaz';
export const SITE_BRAND = SITE_NAME;
export const SITE_DESCRIPTION =
  'I specialize in brand strategy, visual design, and digital experiences.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;
export const TWITTER_HANDLE = '@farukyilmaz';
