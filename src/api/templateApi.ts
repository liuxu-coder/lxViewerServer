import type { template } from '../types/template'

// 模拟数据 - 用于测试
const MOCK_TEMPLATES: template[] = [
  {
    id: '1',
    type: '装备',
    name: '雷达设备',
    properties: {
      name: '雷达设备',
      model: 'RD-1000',
      range: '50km',
      frequency: '2.4GHz',
    },
  },
  {
    id: '2',
    type: '空中平台',
    name: 'J20',
    properties: {
      name: '监控平台',
      version: 'v2.0',
      capacity: '100节点',
      features: ['实时监控', '数据分析', '报警管理'],
    },
  },
  {
    id: '21',
    type: '空中平台',
    name: 'J10',
    properties: {
      name: '监控平台',
      version: 'v2.0',
      capacity: '100节点',
      features: ['实时监控', '数据分析', '报警管理'],
    },
  },
  {
    id: '22',
    type: '空中平台',
    name: 'J30',
    properties: {
      name: '监控平台',
      version: 'v2.0',
      capacity: '100节点',
      features: ['实时监控', '数据分析', '报警管理'],
    },
  },
  {
    id: '23',
    type: '空中平台',
    name: 'J40',
    properties: {
      name: '监控平台',
      version: 'v2.0',
      capacity: '100节点',
      features: ['实时监控', '数据分析', '报警管理'],
    },
  },
  {
    id: '3',
    type: 'sensor',
    name: 'J50',
    properties: {
      name: '温度传感器',
      accuracy: '±0.5°C',
      range: '-40°C to 125°C',
      interface: 'I2C',
    },
  },
  {
    id: '4',
    type: 'camera',
    name: 'J60',
    properties: {
      name: '高清摄像头',
      resolution: '1080p',
      zoom: '20x',
      nightVision: true,
    },
  },
  {
    id: '5',
    type: 'router',
    name: 'J70',
    properties: {
      name: '网络路由器',
      speed: '1Gbps',
      ports: 8,
      wireless: true,
    },
  },
]

// API 基础配置
const API_BASE_URL = '/api/templates'

// 当前模板库ID管理
let currentTemplateLibraryId: string | null = '1234'

// 设置当前模板库ID
export function setCurrentTemplateLibraryId(libraryId: string) {
  currentTemplateLibraryId = libraryId
}

// 获取当前模板库ID
export function getCurrentTemplateLibraryId(): string | null {
  return currentTemplateLibraryId
}

// HTTP 请求工具函数
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  if (!currentTemplateLibraryId) {
    throw new Error('模板库ID未设置，请先调用 setCurrentTemplateLibraryId()')
  }

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      'X-Template-Library-Id': currentTemplateLibraryId,
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// 模板 API 接口
export const templateApi = {
  // 获取所有模板
  async getAllTemplates(libraryId?: string): Promise<template[]> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    // 返回模拟数据用于测试
    return Promise.resolve(MOCK_TEMPLATES)
  },

  // 根据ID获取模板
  async getTemplate(id: string, libraryId?: string): Promise<template> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template>(`${API_BASE_URL}/${id}?libraryId=${targetLibraryId}`)
  },

  // 根据类型获取模板
  async getTemplatesByType(type: string, libraryId?: string): Promise<template[]> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template[]>(
      `${API_BASE_URL}?type=${encodeURIComponent(type)}&libraryId=${targetLibraryId}`,
    )
  },

  // 创建新模板
  async createTemplate(template: Omit<template, 'id'>, libraryId?: string): Promise<template> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template>(`${API_BASE_URL}?libraryId=${targetLibraryId}`, {
      method: 'POST',
      body: JSON.stringify(template),
    })
  },

  // 更新模板
  async updateTemplate(
    id: string,
    template: Partial<template>,
    libraryId?: string,
  ): Promise<template> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template>(`${API_BASE_URL}/${id}?libraryId=${targetLibraryId}`, {
      method: 'PUT',
      body: JSON.stringify(template),
    })
  },

  // 更新模板属性
  async updateTemplateProperties(
    id: string,
    properties: Record<string, any>,
    libraryId?: string,
  ): Promise<template> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template>(`${API_BASE_URL}/${id}/properties?libraryId=${targetLibraryId}`, {
      method: 'PATCH',
      body: JSON.stringify({ properties }),
    })
  },

  // 删除模板
  async deleteTemplate(id: string, libraryId?: string): Promise<void> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<void>(`${API_BASE_URL}/${id}?libraryId=${targetLibraryId}`, {
      method: 'DELETE',
    })
  },

  // 批量删除模板
  async deleteTemplates(ids: string[], libraryId?: string): Promise<void> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<void>(`${API_BASE_URL}/batch?libraryId=${targetLibraryId}`, {
      method: 'DELETE',
      body: JSON.stringify({ ids }),
    })
  },

  // 清空所有模板
  async clearAllTemplates(libraryId?: string): Promise<void> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<void>(`${API_BASE_URL}/clear?libraryId=${targetLibraryId}`, {
      method: 'DELETE',
    })
  },

  // 获取模板数量
  async getTemplateCount(libraryId?: string): Promise<number> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    const response = await request<{ count: number }>(
      `${API_BASE_URL}/count?libraryId=${targetLibraryId}`,
    )
    return response.count
  },

  // 检查模板是否存在
  async hasTemplate(id: string, libraryId?: string): Promise<boolean> {
    try {
      await this.getTemplate(id, libraryId)
      return true
    } catch {
      return false
    }
  },

  // 搜索模板
  async searchTemplates(query: string, libraryId?: string): Promise<template[]> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }
    return request<template[]>(
      `${API_BASE_URL}/search?q=${encodeURIComponent(query)}&libraryId=${targetLibraryId}`,
    )
  },

  // 分页获取模板
  async getTemplatesPaginated(
    page: number = 1,
    pageSize: number = 10,
    type?: string,
    libraryId?: string,
  ): Promise<{
    data: template[]
    total: number
    page: number
    pageSize: number
    totalPages: number
  }> {
    const targetLibraryId = libraryId || currentTemplateLibraryId
    if (!targetLibraryId) {
      throw new Error('模板库ID未设置')
    }

    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      libraryId: targetLibraryId,
    })

    if (type) {
      params.append('type', type)
    }

    return request<{
      data: template[]
      total: number
      page: number
      pageSize: number
      totalPages: number
    }>(`${API_BASE_URL}/paginated?${params}`)
  },
}
