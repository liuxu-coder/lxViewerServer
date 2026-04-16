import { templateApi } from '../api/templateApi'
import type { template } from './template'

// 添加模板
export async function addTemplate(node: Omit<template, 'id'>): Promise<template> {
  return templateApi.createTemplate(node)
}

// 获取模板
export async function getTemplate(id: string): Promise<template | undefined> {
  try {
    return await templateApi.getTemplate(id)
  } catch (error) {
    console.error('获取模板失败:', error)
    return undefined
  }
}

// 删除模板
export async function removeTemplate(id: string): Promise<boolean> {
  try {
    await templateApi.deleteTemplate(id)
    return true
  } catch (error) {
    console.error('删除模板失败:', error)
    return false
  }
}

// 获取所有模板
export async function getAllTemplates(): Promise<template[]> {
  try {
    return await templateApi.getAllTemplates()
  } catch (error) {
    console.error('获取所有模板失败:', error)
    return []
  }
}

// 根据类型获取模板
export async function getTemplatesByType(type: string): Promise<template[]> {
  try {
    return await templateApi.getTemplatesByType(type)
  } catch (error) {
    console.error('根据类型获取模板失败:', error)
    return []
  }
}

// 更新模板属性
export async function updateTemplateProperties(
  id: string,
  properties: Record<string, any>,
): Promise<boolean> {
  try {
    await templateApi.updateTemplateProperties(id, properties)
    return true
  } catch (error) {
    console.error('更新模板属性失败:', error)
    return false
  }
}

// 清空所有模板
export async function clearAllTemplates(): Promise<boolean> {
  try {
    await templateApi.clearAllTemplates()
    return true
  } catch (error) {
    console.error('清空所有模板失败:', error)
    return false
  }
}

// 获取模板数量
export async function getTemplateCount(): Promise<number> {
  try {
    return await templateApi.getTemplateCount()
  } catch (error) {
    console.error('获取模板数量失败:', error)
    return 0
  }
}

// 检查模板是否存在
export async function hasTemplate(id: string): Promise<boolean> {
  try {
    return await templateApi.hasTemplate(id)
  } catch (error) {
    console.error('检查模板是否存在失败:', error)
    return false
  }
}

// 更新完整模板
export async function updateTemplate(id: string, template: Partial<template>): Promise<boolean> {
  try {
    await templateApi.updateTemplate(id, template)
    return true
  } catch (error) {
    console.error('更新模板失败:', error)
    return false
  }
}

// 搜索模板
export async function searchTemplates(query: string): Promise<template[]> {
  try {
    return await templateApi.searchTemplates(query)
  } catch (error) {
    console.error('搜索模板失败:', error)
    return []
  }
}

// 分页获取模板
export async function getTemplatesPaginated(
  page: number = 1,
  pageSize: number = 10,
  type?: string,
): Promise<{
  data: template[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}> {
  try {
    return await templateApi.getTemplatesPaginated(page, pageSize, type)
  } catch (error) {
    console.error('分页获取模板失败:', error)
    return {
      data: [],
      total: 0,
      page,
      pageSize,
      totalPages: 0,
    }
  }
}

// 批量删除模板
export async function removeTemplates(ids: string[]): Promise<boolean> {
  try {
    await templateApi.deleteTemplates(ids)
    return true
  } catch (error) {
    console.error('批量删除模板失败:', error)
    return false
  }
}
