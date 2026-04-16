import express from 'express';
import fs from 'fs';
import path from 'path';
import { template } from '../types/template';

const router = express.Router();

// 数据文件存储路径
const DATA_DIR = path.join(process.cwd(), 'data');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 获取模板库数据文件路径
function getLibraryFilePath(libraryId: string): string {
  return path.join(DATA_DIR, `templates_${libraryId}.json`);
}

// 获取或初始化模板库的模板数据
function getTemplatesByLibraryId(libraryId: string): template[] {
  const filePath = getLibraryFilePath(libraryId);
  
  if (!fs.existsSync(filePath)) {
    // 文件不存在，创建示例数据并写入文件
    const sampleData: template[] = [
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
        id: '3',
        type: 'sensor',
        name: '温度传感器',
        properties: {
          name: '温度传感器',
          accuracy: '±0.5°C',
          range: '-40°C to 125°C',
          interface: 'I2C',
        },
      }
    ];
    fs.writeFileSync(filePath, JSON.stringify(sampleData, null, 2), 'utf8');
    return sampleData;
  }
  
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`读取文件 ${filePath} 失败:`, error);
    return [];
  }
}

// 保存模板库的模板数据
function saveTemplatesByLibraryId(libraryId: string, templates: template[]): void {
  const filePath = getLibraryFilePath(libraryId);
  try {
    fs.writeFileSync(filePath, JSON.stringify(templates, null, 2), 'utf8');
  } catch (error) {
    console.error(`保存文件 ${filePath} 失败:`, error);
    throw new Error('保存数据失败');
  }
}

// 获取所有模板
router.get('/', (req, res) => {
  const libraryId = req.query.libraryId as string;
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  return res.json(templates);
});

// 根据ID获取模板
router.get('/:id', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const id = req.params.id;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const template = templates.find(t => t.id === id);
  
  if (!template) {
    return res.status(404).json({ error: '模板未找到' });
  }
  
  return res.json(template);
});

// 根据类型获取模板
router.get('/type/:type', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const type = req.params.type;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const filteredTemplates = templates.filter(t => t.type === type);
  
  return res.json(filteredTemplates);
});

// 创建新模板
router.post('/', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const newTemplate = req.body;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  if (!newTemplate.name || !newTemplate.type) {
    return res.status(400).json({ error: '模板名称和类型是必需的' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const id = Date.now().toString();
  const createdTemplate: template = {
    id,
    name: newTemplate.name,
    type: newTemplate.type,
    properties: newTemplate.properties || {}
  };
  
  templates.push(createdTemplate);
  saveTemplatesByLibraryId(libraryId, templates);
  return res.status(201).json(createdTemplate);
});

// 更新模板
router.put('/:id', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const id = req.params.id;
  const updates = req.body;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const templateIndex = templates.findIndex(t => t.id === id);
  
  if (templateIndex === -1) {
    return res.status(404).json({ error: '模板未找到' });
  }

  templates[templateIndex] = { ...templates[templateIndex], ...updates };
  saveTemplatesByLibraryId(libraryId, templates);
  return res.json(templates[templateIndex]);
});

// 更新模板属性
router.patch('/:id/properties', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const id = req.params.id;
  const { properties } = req.body;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const templateIndex = templates.findIndex(t => t.id === id);
  
  if (templateIndex === -1) {
    return res.status(404).json({ error: '模板未找到' });
  }

  templates[templateIndex].properties = { ...templates[templateIndex].properties, ...properties };
  saveTemplatesByLibraryId(libraryId, templates);
  return res.json(templates[templateIndex]);
});

// 删除模板
router.delete('/:id', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const id = req.params.id;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const templateIndex = templates.findIndex(t => t.id === id);
  
  if (templateIndex === -1) {
    return res.status(404).json({ error: '模板未找到' });
  }

  templates.splice(templateIndex, 1);
  saveTemplatesByLibraryId(libraryId, templates);
  return res.status(204).send();
});

// 批量删除模板
router.delete('/batch', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const { ids } = req.body;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  if (!Array.isArray(ids)) {
    return res.status(400).json({ error: 'ids必须是数组' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const originalLength = templates.length;
  
  const filteredTemplates = templates.filter(t => !ids.includes(t.id));
  saveTemplatesByLibraryId(libraryId, filteredTemplates);
  
  return res.json({ deleted: originalLength - filteredTemplates.length });
});

// 清空所有模板
router.delete('/clear', (req, res) => {
  const libraryId = req.query.libraryId as string;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  saveTemplatesByLibraryId(libraryId, []);
  return res.status(204).send();
});

// 获取模板数量
router.get('/count', (req, res) => {
  const libraryId = req.query.libraryId as string;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  return res.json({ count: templates.length });
});

// 搜索模板
router.get('/search', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const query = req.query.q as string;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  if (!query) {
    return res.status(400).json({ error: '搜索查询不能为空' });
  }

  const templates = getTemplatesByLibraryId(libraryId);
  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(query.toLowerCase()) ||
    t.type.toLowerCase().includes(query.toLowerCase()) ||
    JSON.stringify(t.properties).toLowerCase().includes(query.toLowerCase())
  );
  
  return res.json(filteredTemplates);
});

// 分页获取模板
router.get('/paginated', (req, res) => {
  const libraryId = req.query.libraryId as string;
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 10;
  const type = req.query.type as string;
  
  if (!libraryId) {
    return res.status(400).json({ error: '模板库ID未提供' });
  }

  let templates = getTemplatesByLibraryId(libraryId);
  
  // 过滤
  if (type) {
    templates = templates.filter(t => t.type === type);
  }

  const total = templates.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, total);
  
  const data = templates.slice(startIndex, endIndex);
  
  return res.json({
    data,
    total,
    page,
    pageSize,
    totalPages
  });
});

export default router;
