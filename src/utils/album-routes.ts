/**
 * 相册路由配置
 */
export interface AlbumRouteConfig {
  /**
   * 相册基础路径
   */
  basePath: string;
  
  /**
   * 是否启用多语言路由
   */
  enableI18n: boolean;
  
  /**
   * 支持的语言列表
   */
  supportedLanguages: string[];
  
  /**
   * 默认语言
   */
  defaultLanguage: string;
}

/**
 * 默认路由配置
 */
export const defaultAlbumRouteConfig: AlbumRouteConfig = {
  basePath: "/albums",
  enableI18n: true,
  supportedLanguages: ["en", "zh-CN"],
  defaultLanguage: "en"
};

/**
 * 生成相册列表路径
 * @param lang 语言代码
 * @param config 路由配置
 * @returns 相册列表路径
 */
export function getAlbumListPath(lang?: string, config: AlbumRouteConfig = defaultAlbumRouteConfig): string {
  if (config.enableI18n) {
    return lang ? `/${lang}${config.basePath}/` : `/${config.defaultLanguage}${config.basePath}/`;
  }
  return `${config.basePath}/`;
}

/**
 * 生成相册详情路径
 * @param albumId 相册ID
 * @param lang 语言代码
 * @param config 路由配置
 * @returns 相册详情路径
 */
export function getAlbumDetailPath(albumId: string, lang?: string, config: AlbumRouteConfig = defaultAlbumRouteConfig): string {
  if (config.enableI18n) {
    return lang 
      ? `/${lang}${config.basePath}/${albumId}/` 
      : `/${config.defaultLanguage}${config.basePath}/${albumId}/`;
  }
  return `${config.basePath}/${albumId}/`;
}