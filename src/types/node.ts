// 实体类型定义
export interface obj {
  id: string
  name: string // 名称
  type: string // 类型
}

export interface node extends obj {
  category: string // 分类
  properties?: Record<string, any> // 属性
}

export interface effect extends obj {
  test: string // 分类
}

export interface equipment extends node {
  effects?: Array<effect> // 特效数组
}

export interface plat extends node {
  position: {
    longitude: number // 经度
    latitude: number // 纬度
    height: number // 高度
  }
  orientation?: {
    heading: number // 方位角
    pitch: number // 俯仰角
    roll: number // 翻滚角
  }
  camp: string
  parent?: string // 上级ID
  svg?: string // SVG图标路径
  model3d?: {
    url: string // 三维模型路径
    scale: number // 缩放比例
  }
  image?: string // 图片路径

  equipments?: Array<equipment> // 装备
  effects?: Array<effect> // 特效数组
}

export interface mark extends node {
  routes?: Array<equipment> // 位置点
}
