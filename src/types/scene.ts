// 实体类型定义
export interface scene {
  id: string
  name: string // 名称
  imgUrl?: string // 图片
  description?: string // 描述信息
  author?: string // 作者
  createdAt?: Date // 创建时间
  updatedAt?: Date // 更新时间    
  properties?: Record<string, any> // 属性
}

class SceneManager {
  private scenes = new Map<string, scene>()
  // 添加想定
  addScene(scene: scene) {
    this.scenes.set(scene.id, scene)
  }

  // 获取想定
  getScene(id: string): scene | undefined {
    return this.scenes.get(id)
  }

  // 删除想定
  removeScene(id: string) {
    this.scenes.delete(id)
  }
  // 获取所有想定
  getAllScenes(): scene[] {
    return Array.from(this.scenes.values())
  }
 
  // 更新节点想定
  updateSceneProperties(id: string, properties: Record<string, any>) {
    const scene = this.scenes.get(id)
    if (scene) {
      scene.properties = { ...scene.properties, ...properties }
      this.scenes.set(id, scene)
    }
  }
  // 清空所有想定
  clearAllScenes() {
    this.scenes.clear()
  }
  getSceneCount(): number {
    return this.scenes.size
  }
  // 检查想定是否存在
  hasScene(id: string): boolean {
    return this.scenes.has(id)
  }
}

const sceneManager = new SceneManager()
export default sceneManager
