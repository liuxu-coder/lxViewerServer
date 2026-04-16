# Template API 使用说明

## 概述

本文档描述了模板管理系统的后端API接口设计和前端调用方式。

## API 接口设计

### 基础URL

```
/api/templates
```

### 接口列表

#### 1. 获取所有模板

- **URL**: `GET /api/templates`
- **响应**: `template[]`

#### 2. 根据ID获取模板

- **URL**: `GET /api/templates/{id}`
- **响应**: `template`

#### 3. 根据类型获取模板

- **URL**: `GET /api/templates?type={type}`
- **响应**: `template[]`

#### 4. 创建新模板

- **URL**: `POST /api/templates`
- **请求体**: `Omit<template, 'id'>`
- **响应**: `template`

#### 5. 更新模板

- **URL**: `PUT /api/templates/{id}`
- **请求体**: `Partial<template>`
- **响应**: `template`

#### 6. 更新模板属性

- **URL**: `PATCH /api/templates/{id}/properties`
- **请求体**: `{ properties: Record<string, any> }`
- **响应**: `template`

#### 7. 删除模板

- **URL**: `DELETE /api/templates/{id}`
- **响应**: `void`

#### 8. 批量删除模板

- **URL**: `DELETE /api/templates/batch`
- **请求体**: `{ ids: string[] }`
- **响应**: `void`

#### 9. 清空所有模板

- **URL**: `DELETE /api/templates/clear`
- **响应**: `void`

#### 10. 获取模板数量

- **URL**: `GET /api/templates/count`
- **响应**: `{ count: number }`

#### 11. 搜索模板

- **URL**: `GET /api/templates/search?q={query}`
- **响应**: `template[]`

#### 12. 分页获取模板

- **URL**: `GET /api/templates/paginated?page={page}&pageSize={pageSize}&type={type}`
- **响应**:

```typescript
{
  data: template[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
```

## 前端使用示例

### 基础使用

```typescript
import {
  addTemplate,
  getTemplate,
  getAllTemplates,
  updateTemplate,
  removeTemplate,
} from '@/types/nodetemplat'

// 获取所有模板
const templates = await getAllTemplates()

// 获取单个模板
const template = await getTemplate('template-id')

// 创建新模板
const newTemplate = await addTemplate({
  type: 'equipment',
  properties: { name: '新设备' },
})

// 更新模板
await updateTemplate('template-id', {
  type: 'updated-type',
  properties: { name: '更新后的名称' },
})

// 删除模板
await removeTemplate('template-id')
```

### 高级功能

```typescript
import {
  searchTemplates,
  getTemplatesPaginated,
  getTemplatesByType,
  removeTemplates,
} from '@/types/nodetemplat'

// 搜索模板
const searchResults = await searchTemplates('设备')

// 分页获取模板
const paginatedResult = await getTemplatesPaginated(1, 10, 'equipment')

// 根据类型获取模板
const equipmentTemplates = await getTemplatesByType('equipment')

// 批量删除模板
await removeTemplates(['id1', 'id2', 'id3'])
```

## 错误处理

所有函数都包含了错误处理机制：

- 当API调用失败时，会在控制台输出错误信息
- 返回安全的默认值（如空数组、false、undefined等）
- 不会抛出未捕获的异常

## 类型定义

```typescript
interface template {
  id: string
  type: string
  properties?: Record<string, any>
}

interface equipmentTemplate extends template {
  effects?: Array<string>
}

interface platTemplate extends template {
  effects?: Array<string>
  equipments?: Array<string>
}
```

## 注意事项

1. 所有API调用都是异步的，需要使用 `await` 或 `.then()`
2. API基础URL可以在 `src/api/templateApi.ts` 中修改
3. 请求头会自动设置 `Content-Type: application/json`
4. 建议在生产环境中添加认证和授权机制
5. 可以根据实际需求调整API接口的设计和实现
