import { nodeApi } from '../api/nodeApi'
import type { node, plat, equipment, mark, effect } from './node'

// 添加节点
export async function addNode(node: Omit<node, 'id'>, scenarioId?: string): Promise<node> {
  return nodeApi.createNode(node, scenarioId)
}

// 获取节点
export async function getNode(id: string, scenarioId?: string): Promise<node | undefined> {
  try {
    return await nodeApi.getNode(id, scenarioId)
  } catch (error) {
    console.error('获取节点失败:', error)
    return undefined
  }
}

// 删除节点
export async function removeNode(id: string, scenarioId?: string): Promise<boolean> {
  try {
    await nodeApi.deleteNode(id, scenarioId)
    return true
  } catch (error) {
    console.error('删除节点失败:', error)
    return false
  }
}

// 获取所有节点
export async function getAllNodes(scenarioId?: string): Promise<node[]> {
  try {
    return await nodeApi.getAllNodes(scenarioId)
  } catch (error) {
    console.error('获取所有节点失败:', error)
    return []
  }
}

// 根据类型获取节点
export async function getNodesByType(type: string, scenarioId?: string): Promise<node[]> {
  try {
    return await nodeApi.getNodesByType(type, scenarioId)
  } catch (error) {
    console.error('根据类型获取节点失败:', error)
    return []
  }
}

// 根据分类获取节点
export async function getNodesByCategory(category: string, scenarioId?: string): Promise<node[]> {
  try {
    return await nodeApi.getNodesByCategory(category, scenarioId)
  } catch (error) {
    console.error('根据分类获取节点失败:', error)
    return []
  }
}

// 更新节点属性
export async function updateNodeProperties(
  id: string,
  properties: Record<string, any>,
  scenarioId?: string,
): Promise<boolean> {
  try {
    await nodeApi.updateNodeProperties(id, properties, scenarioId)
    return true
  } catch (error) {
    console.error('更新节点属性失败:', error)
    return false
  }
}

// 清空所有节点
export async function clearAllNodes(scenarioId?: string): Promise<boolean> {
  try {
    await nodeApi.clearAllNodes(scenarioId)
    return true
  } catch (error) {
    console.error('清空所有节点失败:', error)
    return false
  }
}

// 获取节点数量
export async function getNodeCount(scenarioId?: string): Promise<number> {
  try {
    return await nodeApi.getNodeCount(scenarioId)
  } catch (error) {
    console.error('获取节点数量失败:', error)
    return 0
  }
}

// 检查节点是否存在
export async function hasNode(id: string, scenarioId?: string): Promise<boolean> {
  try {
    return await nodeApi.hasNode(id, scenarioId)
  } catch (error) {
    console.error('检查节点是否存在失败:', error)
    return false
  }
}

// 更新完整节点
export async function updateNode(
  id: string,
  node: Partial<node>,
  scenarioId?: string,
): Promise<boolean> {
  try {
    await nodeApi.updateNode(id, node, scenarioId)
    return true
  } catch (error) {
    console.error('更新节点失败:', error)
    return false
  }
}

// 搜索节点
export async function searchNodes(query: string, scenarioId?: string): Promise<node[]> {
  try {
    return await nodeApi.searchNodes(query, scenarioId)
  } catch (error) {
    console.error('搜索节点失败:', error)
    return []
  }
}

// 分页获取节点
export async function getNodesPaginated(
  page: number = 1,
  pageSize: number = 10,
  type?: string,
  category?: string,
  scenarioId?: string,
): Promise<{
  data: node[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}> {
  try {
    return await nodeApi.getNodesPaginated(page, pageSize, type, category, scenarioId)
  } catch (error) {
    console.error('分页获取节点失败:', error)
    return {
      data: [],
      total: 0,
      page,
      pageSize,
      totalPages: 0,
    }
  }
}

// 批量删除节点
export async function removeNodes(ids: string[], scenarioId?: string): Promise<boolean> {
  try {
    await nodeApi.deleteNodes(ids, scenarioId)
    return true
  } catch (error) {
    console.error('批量删除节点失败:', error)
    return false
  }
}

// 获取平台节点
export async function getPlatforms(scenarioId?: string): Promise<plat[]> {
  try {
    return await nodeApi.getPlatforms(scenarioId)
  } catch (error) {
    console.error('获取平台节点失败:', error)
    return []
  }
}

// 获取装备节点
export async function getEquipments(scenarioId?: string): Promise<equipment[]> {
  try {
    return await nodeApi.getEquipments(scenarioId)
  } catch (error) {
    console.error('获取装备节点失败:', error)
    return []
  }
}

// 获取标记节点
export async function getMarks(scenarioId?: string): Promise<mark[]> {
  try {
    return await nodeApi.getMarks(scenarioId)
  } catch (error) {
    console.error('获取标记节点失败:', error)
    return []
  }
}

// 获取特效节点
export async function getEffects(scenarioId?: string): Promise<effect[]> {
  try {
    return await nodeApi.getEffects(scenarioId)
  } catch (error) {
    console.error('获取特效节点失败:', error)
    return []
  }
}
