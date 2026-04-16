import express from 'express';
import fs from 'fs';
import path from 'path';
import { node, equipment, plat, mark, effect } from '../types/node';

const router = express.Router();

// 数据文件存储路径
const DATA_DIR = path.join(process.cwd(), 'data');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 获取想定数据文件路径
function getScenarioFilePath(scenarioId: string): string {
  return path.join(DATA_DIR, `nodes_${scenarioId}.json`);
}

// 获取或初始化想定的节点数据
function getNodesByScenarioId(scenarioId: string): node[] {
  const filePath = getScenarioFilePath(scenarioId);
  
  if (!fs.existsSync(filePath)) {
    // 文件不存在，创建空数组并写入文件
    const emptyData: node[] = [];
    fs.writeFileSync(filePath, JSON.stringify(emptyData, null, 2), 'utf8');
    return emptyData;
  }
  
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`读取文件 ${filePath} 失败:`, error);
    return [];
  }
}

// 保存想定的节点数据
function saveNodesByScenarioId(scenarioId: string, nodes: node[]): void {
  const filePath = getScenarioFilePath(scenarioId);
  try {
    fs.writeFileSync(filePath, JSON.stringify(nodes, null, 2), 'utf8');
  } catch (error) {
    console.error(`保存文件 ${filePath} 失败:`, error);
    throw new Error('保存数据失败');
  }
}

// 获取所有节点
router.get('/', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  return res.json(nodes);
});

// 根据ID获取节点
router.get('/:id', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const id = req.params.id;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const node = nodes.find(n => n.id === id);
  
  if (!node) {
    return res.status(404).json({ error: '节点未找到' });
  }
  
  return res.json(node);
});

// 根据类型获取节点
router.get('/type/:type', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const type = req.params.type;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const filteredNodes = nodes.filter(n => n.type === type);
  
  return res.json(filteredNodes);
});

// 根据分类获取节点
router.get('/category/:category', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const category = req.params.category;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const filteredNodes = nodes.filter(n => n.category === category);
  
  return res.json(filteredNodes);
});

// 创建新节点
router.post('/', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const newNode = req.body;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  if (!newNode.name || !newNode.type) {
    return res.status(400).json({ error: '节点名称和类型是必需的' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const id = Date.now().toString();
  const createdNode: node = {
    id,
    name: newNode.name,
    type: newNode.type,
    category: newNode.category || '',
    properties: newNode.properties || {}
  };
  
  nodes.push(createdNode);
  saveNodesByScenarioId(scenarioId, nodes);
  return res.status(201).json(createdNode);
});

// 更新节点
router.put('/:id', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const id = req.params.id;
  const updates = req.body;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const nodeIndex = nodes.findIndex(n => n.id === id);
  
  if (nodeIndex === -1) {
    return res.status(404).json({ error: '节点未找到' });
  }

  nodes[nodeIndex] = { ...nodes[nodeIndex], ...updates };
  saveNodesByScenarioId(scenarioId, nodes);
  return res.json(nodes[nodeIndex]);
});

// 更新节点属性
router.patch('/:id/properties', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const id = req.params.id;
  const { properties } = req.body;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const nodeIndex = nodes.findIndex(n => n.id === id);
  
  if (nodeIndex === -1) {
    return res.status(404).json({ error: '节点未找到' });
  }

  nodes[nodeIndex].properties = { ...nodes[nodeIndex].properties, ...properties };
  saveNodesByScenarioId(scenarioId, nodes);
  return res.json(nodes[nodeIndex]);
});

// 删除节点
router.delete('/:id', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const id = req.params.id;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const nodeIndex = nodes.findIndex(n => n.id === id);
  
  if (nodeIndex === -1) {
    return res.status(404).json({ error: '节点未找到' });
  }

  nodes.splice(nodeIndex, 1);
  saveNodesByScenarioId(scenarioId, nodes);
  return res.status(204).send();
});

// 批量删除节点
router.delete('/batch', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const { ids } = req.body;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  if (!Array.isArray(ids)) {
    return res.status(400).json({ error: 'ids必须是数组' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const originalLength = nodes.length;
  
  const filteredNodes = nodes.filter(n => !ids.includes(n.id));
  saveNodesByScenarioId(scenarioId, filteredNodes);
  
  return res.json({ deleted: originalLength - filteredNodes.length });
});

// 清空所有节点
router.delete('/clear', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  saveNodesByScenarioId(scenarioId, []);
  return res.status(204).send();
});

// 获取节点数量
router.get('/count', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  return res.json({ count: nodes.length });
});

// 搜索节点
router.get('/search', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const query = req.query.q as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  if (!query) {
    return res.status(400).json({ error: '搜索查询不能为空' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const filteredNodes = nodes.filter(n => 
    n.name.toLowerCase().includes(query.toLowerCase()) ||
    n.type.toLowerCase().includes(query.toLowerCase()) ||
    n.category.toLowerCase().includes(query.toLowerCase()) ||
    JSON.stringify(n.properties).toLowerCase().includes(query.toLowerCase())
  );
  
  return res.json(filteredNodes);
});

// 分页获取节点
router.get('/paginated', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 10;
  const type = req.query.type as string;
  const category = req.query.category as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  let nodes = getNodesByScenarioId(scenarioId);
  
  // 过滤
  if (type) {
    nodes = nodes.filter(n => n.type === type);
  }
  if (category) {
    nodes = nodes.filter(n => n.category === category);
  }

  const total = nodes.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, total);
  
  const data = nodes.slice(startIndex, endIndex);
  
  return res.json({
    data,
    total,
    page,
    pageSize,
    totalPages
  });
});

// 获取平台节点
router.get('/platforms', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const platforms = nodes.filter(n => n.type === 'platform') as plat[];
  
  return res.json(platforms);
});

// 获取装备节点
router.get('/equipments', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const equipments = nodes.filter(n => n.type === 'equipment') as equipment[];
  
  return res.json(equipments);
});

// 获取标记节点
router.get('/marks', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const marks = nodes.filter(n => n.type === 'mark') as mark[];
  
  return res.json(marks);
});

// 获取特效节点
router.get('/effects', (req, res) => {
  const scenarioId = req.query.scenarioId as string;
  
  if (!scenarioId) {
    return res.status(400).json({ error: '想定ID未提供' });
  }

  const nodes = getNodesByScenarioId(scenarioId);
  const effects = nodes.filter(n => n.type === 'effect').map(n => ({
    ...n,
    test: (n as any).test || '' // 添加必需的test属性
  })) as effect[];
  
  return res.json(effects);
});

export default router;
