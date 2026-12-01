import type { Season } from './products';

/**
 * AI-generated illustration images, stored in the "Site Images" table.
 * Product images are placeholders until real photos are available — they are labelled "Ảnh minh hoạ".
 */
const BASE = 'https://files.zite.com/orgid-940056/base-96b5289b4af037d7/fieldid-fx4JVQ4vjeR/';

export const SITE_IMAGES = {
  hero: BASE + 'wP6qRBGNC2D5WVQUCfC2wy/ai-generated-1796003180583.png',
  giftBox: BASE + 'r86jsyuPEzYeT8oKKKFvEe/summer-gift.png',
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
 * Photos per product from the "Site Images" table, in the same order as uploaded there:
 * [set photo, son, má hồng, phấn mắt]. A first photo whose name starts with "ai-generated"
 * is only an illustration (shown with the "Ảnh minh hoạ" label).
 */
export const PRODUCT_GALLERY: Record<string, string[]> = {
  'mini-spring-warm': [BASE + '7LzFQEpva62w6Q3UVxtzLa/spring-mini.jpg', BASE + 'uH9LgZcR7v6gVpGduy2G82/MN-SP-Mooekiss-S01.jpg', BASE + 'gtQaRLUyZn1DZpCSAXQF4v/MN-SP-JL-110.jpg', BASE + 'c6VsVmQEHJTLL1r52TqKwq/MN-SP-JL-CC03.jpg'],
  'mini-autumn-warm': [BASE + 'ef4BGpDfSkRE2XRr6NshBT/autumn-mini.jpg', BASE + 'g8CPXaAqxL6fju7n6cDcuP/MN-AT-Mooekiss-V08.jpg', BASE + 'k1Mysu5eDo9bbo2JpxW4G3/MN-AT-JL-22.jpg', BASE + 'uSNeCUx9DxaFTSmpLbk9S1/MN-AT-VC-D01.jpg'],
  'mini-summer-cool': [BASE + '6K4bj8Za86Q5PxNVRSwUzn/summer-mini.jpg', BASE + '1B9vjEWXwgvoH7S67oHJ8C/MN-SM-CL-G102.jpg', BASE + '5L33RcZ5nGLUx2y7mVVv11/SM-Mooekiss-01-Qua-va.jpg', BASE + 'kc2m3MdEZ7S3KCozGk4zKi/MN-SM-VC-S01.jpg'],
  'mini-winter-cool': [BASE + '4DMg4s9ic8J8A9WV4DMeNH/winter-mini.jpg', BASE + 'rizZgZgqS5KijkZTAHqDab/MN-WT-Mooekiss-V14.jpg', BASE + 'u7mcMiPNgWHL8MVE25H5Jp/MN-WT-JL-18.jpg', BASE + 'aud3ACr8KPXJuegcLvgfxH/MN-SM-VC-S01.jpg'],
  'tieu-chuan-spring-warm': [BASE + 'dvMx47MQbLsToWBLnYmR9Y/spring-std.jpg', BASE + 'vBP3V46hg2EE2BQKppQjwa/STD-SP-Mooekiss-D08.jpg', BASE + '1bdo1nNUNeqADaHUtD2WNF/STD-SP-Mooekiss-03.jpg', BASE + '2ULHMzc13JUegUqQNv7yZx/STD-SP-JL-CC05.jpg'],
  'tieu-chuan-autumn-warm': [BASE + 'qe5SqncxwUrNZ921D9acYa/autumn-std.jpg', BASE + 'ngkkL86kzBSPAAM5Mr6hGS/STD-AT-Mooekiss-V19.jpg', BASE + 'kBZHFaruGcY4uSDaswu2vW/AT-Mooekiss-02-Hong-tra.jpg', BASE + 'gimuFGwa7xEkjuvUMAuo9h/AT-JL-CC01.jpg'],
  'tieu-chuan-summer-cool': [BASE + 'fJWTPKSSGEK1Sd9pKM455a/ai-generated-1796003182648.png', BASE + 'j67oncAzoGrGUw4bvt3MFE/STD-SM-Mooekiss-V13.jpg', BASE + '2hpKrYCzE8dGJBiLdiesPj/STD-SM-JL-101.jpg', BASE + 'k9JwRZ3B5Hyt4DjLJeHYbv/SM-VC-S01.jpg'],
  'tieu-chuan-winter-cool': [BASE + 'v2ebi3742c6ZgcRWdCRQhF/ai-generated-1796003182954.png', BASE + 'xrgJ4hxZ9ux8bYKuCwd8ra/STD-WT-Mooekiss-D07.jpg', BASE + 'wYBnKa75B7mr4u1aBBF85A/Mooekiss-09-Hong-mun.jpg', BASE + '5woZGNZ4YU4JRjtzWadEdE/JL-CC02.jpg'],
  'qua-tang-spring-warm': [BASE + 'bqTnMh4Juh9V57oGFg6Zr4/spring-gift.png', BASE + 'pPi8FknkXKKyTfcUxErQVg/carslan-4.5g-g112.jpg', BASE + 'noodQRG8dtDQ4uXTo2xra6/SP-JD-03.jpg', BASE + '4rtG2E5FKaGLKGXNeeXXMG/SP-VC-S04.jpg'],
  'qua-tang-autumn-warm': [BASE + 'bS17T5YZrxsPj12k9rfdQd/autumn-gift.png', BASE + 'eYotA5JbKzfAroXY6gM8Th/AT-JD-105.jpg', BASE + 'bQmbv2vZdVSzE3VwXFrap7/AT-Mooekiss-02-Hong-tra.jpg', BASE + '87M23CNE2rvCRKv9eMRVzu/AT-JL-CC01.jpg'],
  'qua-tang-summer-cool': [BASE + '4AXNMXj5hJLhouvEEFjNNE/summer-gift.png', BASE + 'iQnJngLcSUse4bjtge3qx3/SM-JD-N03.jpg', BASE + 's6KaMQznuAjsDXMnUCeKLm/SM-Mooekiss-01-Qua-va.jpg', BASE + 'jTaJGuufqnntssMJwsbH8c/SM-VC-S01.jpg'],
  'hop-co-6-mon': [BASE + 'o9pAsTxYrVFNC82ys3PBtE/Ca-1.jpg', BASE + 'ebHq6jPy3nxTKDraBWa1m5/Ca-2.png', BASE + 'xBnkRfvBrr618etAqw88Qz/Ca-3.jpg'],
  'qua-tang-winter-cool': [BASE + '9vAQsjVZb9CevR4TPSLsDk/winter-gift.png', BASE + '51WPE1Jxsdryc4JsoHLpqV/carslan-4.5g-g107.jpg', BASE + 'pzc8cvafs86SvV5Qx6AiCk/Mooekiss-09-Hong-mun.jpg', BASE + 'h26fJ5oBJKWwV1WcCaCawi/JL-CC02.jpg'],
};

export const isIllustration = (url: string) => url.includes('/ai-generated-');

/** Real set photo (first gallery photo, when it is not an AI illustration). */
export const REAL_PRODUCT_IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(PRODUCT_GALLERY).filter(([, g]) => g[0] && !isIllustration(g[0])).map(([k, g]) => [k, g[0]]),
);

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
