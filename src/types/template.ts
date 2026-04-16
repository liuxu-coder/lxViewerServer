// 实体类型定义
export interface template {
  id: string
  type: string // 类型
  name: string // 名称
  properties?: Record<string, any> // 属性
}

export interface equipmentTemplate extends template {
  effects?: Array<string> // 特效数组
}

export interface platTemplate extends template {
  effects?: Array<string> // 特效数组
  equipments?: Array<string> // 装备
}
