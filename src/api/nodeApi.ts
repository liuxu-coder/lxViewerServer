import type { node, equipment, plat, mark, effect } from '../types/node'

// API 基础配置
const API_BASE_URL = '/api/nodes'

// 当前想定ID管理
let currentScenarioId: string | null = null

// 设置当前想定ID
export function setCurrentScenarioId(scenarioId: string) {
  currentScenarioId = scenarioId
}

// 获取当前想定ID
export function getCurrentScenarioId(): string | null {
  return currentScenarioId
}

// HTTP 请求工具函数
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  if (!currentScenarioId) {
    throw new Error('想定ID未设置，请先调用 setCurrentScenarioId()')
  }

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      'X-Scenario-Id': currentScenarioId,
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// 节点 API 接口
export const nodeApi = {
  // 获取所有节点
  async getAllNodes(scenarioId?: string): Promise<node[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node[]>(`${API_BASE_URL}?scenarioId=${targetScenarioId}`)
  },

  // 根据ID获取节点
  async getNode(id: string, scenarioId?: string): Promise<node> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node>(`${API_BASE_URL}/${id}?scenarioId=${targetScenarioId}`)
  },

  // 根据类型获取节点
  async getNodesByType(type: string, scenarioId?: string): Promise<node[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node[]>(
      `${API_BASE_URL}?type=${encodeURIComponent(type)}&scenarioId=${targetScenarioId}`,
    )
  },

  // 根据分类获取节点
  async getNodesByCategory(category: string, scenarioId?: string): Promise<node[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node[]>(
      `${API_BASE_URL}?category=${encodeURIComponent(category)}&scenarioId=${targetScenarioId}`,
    )
  },

  // 创建新节点
  async createNode(node: Omit<node, 'id'>, scenarioId?: string): Promise<node> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node>(`${API_BASE_URL}?scenarioId=${targetScenarioId}`, {
      method: 'POST',
      body: JSON.stringify(node),
    })
  },

  // 更新节点
  async updateNode(id: string, node: Partial<node>, scenarioId?: string): Promise<node> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node>(`${API_BASE_URL}/${id}?scenarioId=${targetScenarioId}`, {
      method: 'PUT',
      body: JSON.stringify(node),
    })
  },

  // 更新节点属性
  async updateNodeProperties(
    id: string,
    properties: Record<string, any>,
    scenarioId?: string,
  ): Promise<node> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node>(`${API_BASE_URL}/${id}/properties?scenarioId=${targetScenarioId}`, {
      method: 'PATCH',
      body: JSON.stringify({ properties }),
    })
  },

  // 删除节点
  async deleteNode(id: string, scenarioId?: string): Promise<void> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<void>(`${API_BASE_URL}/${id}?scenarioId=${targetScenarioId}`, {
      method: 'DELETE',
    })
  },

  // 批量删除节点
  async deleteNodes(ids: string[], scenarioId?: string): Promise<void> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<void>(`${API_BASE_URL}/batch?scenarioId=${targetScenarioId}`, {
      method: 'DELETE',
      body: JSON.stringify({ ids }),
    })
  },

  // 清空所有节点
  async clearAllNodes(scenarioId?: string): Promise<void> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<void>(`${API_BASE_URL}/clear?scenarioId=${targetScenarioId}`, {
      method: 'DELETE',
    })
  },

  // 获取节点数量
  async getNodeCount(scenarioId?: string): Promise<number> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    const response = await request<{ count: number }>(
      `${API_BASE_URL}/count?scenarioId=${targetScenarioId}`,
    )
    return response.count
  },

  // 检查节点是否存在
  async hasNode(id: string, scenarioId?: string): Promise<boolean> {
    try {
      await this.getNode(id, scenarioId)
      return true
    } catch {
      return false
    }
  },

  // 搜索节点
  async searchNodes(query: string, scenarioId?: string): Promise<node[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<node[]>(
      `${API_BASE_URL}/search?q=${encodeURIComponent(query)}&scenarioId=${targetScenarioId}`,
    )
  },

  // 分页获取节点
  async getNodesPaginated(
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
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }

    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      scenarioId: targetScenarioId,
    })

    if (type) {
      params.append('type', type)
    }
    if (category) {
      params.append('category', category)
    }

    return request<{
      data: node[]
      total: number
      page: number
      pageSize: number
      totalPages: number
    }>(`${API_BASE_URL}/paginated?${params}`)
  },

  // 获取平台节点
  async getPlatforms(scenarioId?: string): Promise<plat[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<plat[]>(`${API_BASE_URL}/platforms?scenarioId=${targetScenarioId}`)
  },

  // 获取装备节点
  async getEquipments(scenarioId?: string): Promise<equipment[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<equipment[]>(`${API_BASE_URL}/equipments?scenarioId=${targetScenarioId}`)
  },

  // 获取标记节点
  async getMarks(scenarioId?: string): Promise<mark[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<mark[]>(`${API_BASE_URL}/marks?scenarioId=${targetScenarioId}`)
  },

  // 获取特效节点
  async getEffects(scenarioId?: string): Promise<effect[]> {
    const targetScenarioId = scenarioId || currentScenarioId
    if (!targetScenarioId) {
      throw new Error('想定ID未设置')
    }
    return request<effect[]>(`${API_BASE_URL}/effects?scenarioId=${targetScenarioId}`)
  },
}
