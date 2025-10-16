import I18nKeys from "./src/locales/keys";
import type { Configuration } from "./src/types/config";

const MizukixConfig: Configuration = {
  title: "MizukiX",
  subTitle: "MizukiX Template Demo Site",
  brandTitle: "MizukiX",

  description: "Demo Site",

  site: "https://mizukix.mysqil.com",

  locale: "en", // set for website language and date format

  navigators: [
    {
      nameKey: I18nKeys.nav_bar_home,
      href: "/",
    },
    {
      nameKey: I18nKeys.nav_bar_archive,
      href: "/archive",
    },
    {
      nameKey: I18nKeys.nav_bar_about,
      href: "/about",
    },
    {
      nameKey: I18nKeys.nav_bar_links,
      href: "/links",
    },
    {
      nameKey: I18nKeys.nav_bar_albums,
      href: "/albums/",
    },
    {
      nameKey: I18nKeys.nav_bar_github,
      href: "https://github.com/matsuzaka-yuki/MizukiX",
    },
  ],

  username: "まつざか ゆき",
  sign: "Ad Astra Per Aspera.",
  avatarUrl: "/images/avatar.webp",
  socialLinks: [
    {
      icon: "line-md:github-loop",
      link: "https://github.com/matsuzaka-yuki/MizukiX",
    },
    {
      icon: "mingcute:bilibili-line",
      link: "https://space.bilibili.com/701864046",
    },
  ],
  maxSidebarCategoryChip: 6, // It is recommended to set it to a common multiple of 2 and 3
  maxSidebarTagChip: 12,
  maxFooterCategoryChip: 6,
  maxFooterTagChip: 24,

  banners: [
        "/images/banner/1.webp",
        "/images/banner/2.webp",
        "/images/banner/3.webp",
        "/images/banner/4.webp",
  ],

  slugMode: "HASH", // 'RAW' | 'HASH'

  license: {
    name: "CC BY-NC-SA 4.0",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  },

  // WIP functions
  bannerStyle: "LOOP", // 'loop' | 'static' | 'hidden'
};

export default MizukixConfig;
