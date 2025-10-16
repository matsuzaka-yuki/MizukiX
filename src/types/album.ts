/**
 * 相册照片信息
 */
export interface Photo {
  /**
   * 照片唯一标识符
   */
  id: string;
  
  /**
   * 照片文件路径
   */
  src: string;
  
  /**
   * 缩略图路径（可选）
   */
  thumbnail?: string;
  
  /**
   * 照片替代文本
   */
  alt: string;
  
  /**
   * 照片标题
   */
  title?: string;
  
  /**
   * 照片描述
   */
  description?: string;
  
  /**
   * 照片标签
   */
  tags?: string[];
  
  /**
   * 拍摄日期
   */
  date?: string;
  
  /**
   * 拍摄地点
   */
  location?: string;
  
  /**
   * 照片宽度（像素）
   */
  width?: number;
  
  /**
   * 照片高度（像素）
   */
  height?: number;
  
  /**
   * 相机型号
   */
  camera?: string;
  
  /**
   * 镜头型号
   */
  lens?: string;
  
  /**
   * 拍摄参数
   */
  settings?: {
    /**
     * 光圈值
     */
    aperture?: string;
    
    /**
     * 快门速度
     */
    shutterSpeed?: string;
    
    /**
     * ISO值
     */
    iso?: number;
    
    /**
     * 焦距
     */
    focalLength?: string;
  };
}

/**
 * 相册分组信息
 */
export interface AlbumGroup {
  /**
   * 相册唯一标识符（文件夹名）
   */
  id: string;
  
  /**
   * 相册标题
   */
  title: string;
  
  /**
   * 相册描述
   */
  description?: string;
  
  /**
   * 相册封面图片路径
   */
  cover: string;
  
  /**
   * 相册创建日期
   */
  date: string;
  
  /**
   * 拍摄地点
   */
  location?: string;
  
  /**
   * 相册标签
   */
  tags?: string[];
  
  /**
   * 布局类型（网格或瀑布流）
   */
  layout?: 'grid' | 'masonry';
  
  /**
   * 网格列数（仅在grid布局时有效）
   */
  columns?: number;
  
  /**
   * 是否隐藏相册
   */
  hidden?: boolean;
  
  /**
   * 模式（本地或外链）
   */
  mode?: 'local' | 'external';
  
  /**
   * 相册中的照片列表
   */
  photos: Photo[];
}