import type { Season } from './products';

/**
 * AI-generated illustration images, stored in the "Site Images" table.
 * Product images are placeholders until real photos are available — they are labelled "Ảnh minh hoạ".
 */
const BASE = 'https://files.zite.com/orgid-940056/base-96b5289b4af037d7/fieldid-fx4JVQ4vjeR/';

export const SITE_IMAGES = {
  hero: BASE + 'wP6qRBGNC2D5WVQUCfC2wy/ai-generated-1796003180583.png',
  giftBox: BASE + 'gCCAQAbrSpuzbbp1xDtUsd/ai-generated-1796003182516.png',
  about1: BASE + 'vGQ9VrpY5jGXoupVaDpxps/ai-generated-1796003178888.png',
  about2: BASE + '9wYBm3srophcbUaCL8ZAE8/ai-generated-1796003185035.png',
  /** Brand cover (LiTi Box logo banner) — set once the image is uploaded to the "about-cover" row. */
  aboutCover: BASE + '4nH9dA8KnjskYFKnDhYNaV/BAA.jpg',
};

export const SEASON_IMAGES: Record<Season, string> = {
  'Spring Warm': BASE + 'hPRM44Hhe39DDBpMf7bvio/ai-generated-1796003183505.png',
  'Autumn Warm': BASE + 'ntQwteXooFuPFCw2zKbrkR/ai-generated-1796003182749.png',
  'Summer Cool': BASE + 'dJSJL3usSUudTg8JXLxgC1/ai-generated-1796003179943.png',
  'Winter Cool': BASE + 'sd9Gjz3bGiLygtt16m77te/ai-generated-1796003178987.png',
};

/**
 * Real product photos, keyed by product slug. These take priority over the AI images below
 * and are shown without the "Ảnh minh hoạ" label. Fill in once uploaded to the matching "Site Images" row.
 */
export const REAL_PRODUCT_IMAGES: Record<string, string> = {
  'mini-spring-warm': BASE + 'jqVBKWBAPdr5xAnhF9Qrqv/spring-mini.jpg',
  'mini-autumn-warm': BASE + 'qJgMBfpTignz7BnE96ydte/autumn-mini.jpg',
  'mini-summer-cool': BASE + 'oQtSDhURQxSV8TvzE6Jozf/summer-mini.jpg',
  'mini-winter-cool': BASE + '95TchKcGgibeM9BUmFc3eY/winter-mini.jpg',
  'bo-co-13-mon': BASE + 'uzNneX7yKjHPsZN3QWpJAX/bo-co-13-mon.jpg',
};

/** AI illustration images, keyed by product slug. */
export const PRODUCT_IMAGES: Record<string, string> = {
  'mini-spring-warm': BASE + 'anBx4uy6sJeg2akEEjJJwc/ai-generated-1796003178377.png',
  'tieu-chuan-spring-warm': BASE + 'emWUA1tJp1gN93bXjn6ovg/ai-generated-1796003182540.png',
  'qua-tang-spring-warm': BASE + 'kbdQX1gCwqKTdeBgdf2Par/ai-generated-1796003183288.png',
  'mini-autumn-warm': BASE + '8ztnjdVuHatTDiwekq8YWZ/ai-generated-1796003179182.png',
  'tieu-chuan-autumn-warm': BASE + 'tUAiSqUFbFdpKTHyvukn2T/ai-generated-1796003182691.png',
  'qua-tang-autumn-warm': BASE + 'vbRinDPUsuwfgh7N391Xb9/ai-generated-1796003184703.png',
  'mini-summer-cool': BASE + 'cmYBvk7Yxbv6UQjxQTktag/ai-generated-1796003180530.png',
  'tieu-chuan-summer-cool': BASE + 'r8JWutzDKvQVpbMhNMzm7F/ai-generated-1796003182648.png',
  'qua-tang-summer-cool': BASE + 'iXCnhoR9svHQAPF3ikFQj3/ai-generated-1796003182551.png',
  'mini-winter-cool': BASE + 'mgnkWJcwHoMZzG1jqosyTw/ai-generated-1796003178368.png',
  'tieu-chuan-winter-cool': BASE + 'dxUwQBm4KABbkdnNQ7fbAy/ai-generated-1796003182954.png',
  'qua-tang-winter-cool': BASE + 'nXEyZxL4bvzgtgqLT3FKUP/ai-generated-1796003183392.png',
};
