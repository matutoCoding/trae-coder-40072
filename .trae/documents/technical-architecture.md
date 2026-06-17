## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React 18 + TypeScript"] --> B["React Router v6"]
        A --> C["Zustand 状态管理"]
        A --> D["Tailwind CSS"]
        A --> E["Recharts 图表库"]
    end
    subgraph "数据层"
        F["Mock 数据服务"]
        G["本地状态持久化"]
    end
    A --> F
    C --> G
```

本项目为纯前端管理后台，使用 Mock 数据模拟真实业务数据，不涉及后端服务。

## 2. 技术说明

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **路由**：React Router DOM v6
- **状态管理**：Zustand
- **图表库**：Recharts
- **图标**：Lucide React
- **数据方案**：Mock 数据（内置模拟数据集）
- **后端**：无（纯前端项目）

## 3. 路由定义

| 路由路径 | 用途 |
|----------|------|
| `/` | 重定向至总览仪表盘 |
| `/dashboard` | 总览仪表盘，全厂生产概况与关键指标 |
| `/coal-blending` | 配煤备煤模块主页 |
| `/coal-blending/ratio` | 配煤比例方案管理 |
| `/coal-blending/fines` | 备煤粉碎细度监控 |
| `/charging-pushing` | 装煤推焦模块主页 |
| `/charging-pushing/record` | 装煤量记录 |
| `/charging-pushing/schedule` | 推焦计划编排 |
| `/carbonization` | 炭化炼焦模块主页 |
| `/carbonization/temperature` | 炭化室温度监控 |
| `/carbonization/time-control` | 结焦时间控制 |
| `/quenching-screening` | 熄焦筛焦模块主页 |
| `/quenching-screening/wet-quench` | 湿法熄焦记录 |
| `/quenching-screening/grading` | 焦炭筛分分级 |
| `/gas-purification` | 煤气净化模块主页 |
| `/gas-purification/raw-gas` | 荒煤气导出监控 |
| `/gas-purification/separation` | 焦油氨水分离 |
| `/byproduct` | 副产回收模块主页 |
| `/byproduct/ammonium-sulfate` | 硫铵回收数据 |
| `/scheduling` | 生产调度模块主页 |
| `/scheduling/oven-cycle` | 焦炉作业循环 |

## 4. API 定义

本项目为纯前端，使用 Mock 数据服务。数据接口定义如下：

```typescript
interface CoalBlendRecipe {
  id: string;
  name: string;
  coalTypes: { name: string; ratio: number }[];
  volatility: number;
  ash: number;
  sulfur: number;
  createdAt: string;
  status: 'active' | 'draft' | 'archived';
}

interface CrushingFines {
  id: string;
  timestamp: string;
  fineness: number;
  targetFineness: number;
  qualified: boolean;
}

interface ChargingRecord {
  id: string;
  ovenNumber: number;
  planWeight: number;
  actualWeight: number;
  operator: string;
  timestamp: string;
}

interface PushSchedule {
  id: string;
  ovenNumber: number;
  plannedTime: string;
  actualTime?: string;
  status: 'planned' | 'in-progress' | 'completed' | 'delayed';
}

interface OvenTemperature {
  ovenNumber: number;
  temperature: number;
  targetTemp: number;
  timestamp: string;
  status: 'normal' | 'high' | 'low';
}

interface CokingTimeControl {
  ovenNumber: number;
  startTime: string;
  targetDuration: number;
  elapsed: number;
  remaining: number;
  status: 'coking' | 'completed' | 'overtime';
}

interface QuenchRecord {
  id: string;
  ovenNumber: number;
  quenchType: 'wet';
  waterConsumption: number;
  quenchDuration: number;
  operator: string;
  timestamp: string;
}

interface CokeGrading {
  id: string;
  timestamp: string;
  grades: { name: string; weight: number; percentage: number }[];
  totalWeight: number;
}

interface RawGasExport {
  id: string;
  timestamp: string;
  flowRate: number;
  temperature: number;
  pressure: number;
}

interface TarAmmoniaSeparation {
  id: string;
  timestamp: string;
  tarOutput: number;
  ammoniaWaterOutput: number;
  separationEfficiency: number;
}

interface AmmoniumSulfateRecovery {
  id: string;
  timestamp: string;
  production: number;
  purity: number;
  recoveryRate: number;
}

interface OvenCycle {
  ovenNumber: number;
  cycleId: string;
  stages: { name: string; start: string; end: string; duration: number }[];
  currentStage: string;
  progress: number;
}

interface Alert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  module: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}
```

## 5. 服务器架构图

不适用（纯前端项目，无后端服务）

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    CoalBlendRecipe ||--o{ CoalTypeRatio : contains
    ChargingRecord }o--|| Oven : "belongs to"
    PushSchedule }o--|| Oven : "belongs to"
    OvenTemperature }o--|| Oven : "belongs to"
    CokingTimeControl }o--|| Oven : "belongs to"
    QuenchRecord }o--|| Oven : "belongs to"
    CokeGrading ||--o{ GradeEntry : contains
    OvenCycle }o--|| Oven : "belongs to"
    OvenCycle ||--o{ CycleStage : contains
    Alert }o--|| Module : "belongs to"

    Oven {
        int ovenNumber PK
        string status
    }
    CoalBlendRecipe {
        string id PK
        string name
        float volatility
        float ash
        float sulfur
        string status
    }
    CoalTypeRatio {
        string name
        float ratio
    }
    ChargingRecord {
        string id PK
        int ovenNumber FK
        float planWeight
        float actualWeight
        string operator
        string timestamp
    }
    PushSchedule {
        string id PK
        int ovenNumber FK
        string plannedTime
        string status
    }
    OvenTemperature {
        int ovenNumber FK
        float temperature
        float targetTemp
        string status
    }
    CokingTimeControl {
        int ovenNumber FK
        float targetDuration
        float elapsed
        string status
    }
    QuenchRecord {
        string id PK
        int ovenNumber FK
        float waterConsumption
        float quenchDuration
    }
    CokeGrading {
        string id PK
        float totalWeight
        string timestamp
    }
    GradeEntry {
        string name
        float weight
        float percentage
    }
    RawGasExport {
        string id PK
        float flowRate
        float temperature
        float pressure
    }
    TarAmmoniaSeparation {
        string id PK
        float tarOutput
        float ammoniaWaterOutput
        float separationEfficiency
    }
    AmmoniumSulfateRecovery {
        string id PK
        float production
        float purity
        float recoveryRate
    }
    OvenCycle {
        string cycleId PK
        int ovenNumber FK
        string currentStage
        float progress
    }
    CycleStage {
        string name
        float duration
    }
    Alert {
        string id PK
        string level
        string module
        string message
        boolean acknowledged
    }
```

### 6.2 数据定义语言

本项目使用前端 Mock 数据，不涉及数据库 DDL。Mock 数据以 TypeScript 常量形式定义在各模块的 data 文件中。
