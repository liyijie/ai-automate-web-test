# 系统架构设计

## 🏗️ Skills方案架构

```
┌────────────────────────────────────────────────────┐
│           Claude + Claude Code (已有)               │
│  • 自然语言理解                                      │
│  • 多模态分析 (文本/图像/视频)                       │
│  • 代码生成                                         │
│  • 对话交互                                         │
└────────────────────────────────────────────────────┘
                        ↓
┌────────────────────────────────────────────────────┐
│         AI Test Automation Skill (开发)             │
│                                                     │
│  workflows/                                         │
│    ├─ 1_input_processing/      自然语言/视频解析    │
│    ├─ 2_standardization/       生成Gherkin+JSON    │
│    ├─ 3_script_generation/     生成Playwright       │
│    ├─ 4_execution/             运行测试             │
│    └─ 5_maintenance/           自愈修复             │
└────────────────────────────────────────────────────┘
                        ↓
┌────────────────────────────────────────────────────┐
│           MCP Tools (已有)                          │
│                                                     │
│  • Desktop Commander                                │
│    - 文件读写 (测试脚本)                             │
│    - 进程管理 (运行测试)                             │
│    - 搜索能力 (查找文件)                             │
│                                                     │
│  • bash_tool                                        │
│    - 执行npm/npx命令                                │
│    - 运行Playwright测试                             │
│    - Git版本控制                                    │
│                                                     │
│  • file_system                                      │
│    - 项目结构管理                                    │
│    - 配置文件管理                                    │
└────────────────────────────────────────────────────┘
                        ↓
┌────────────────────────────────────────────────────┐
│         Playwright (本地安装)                        │
│                                                     │
│  • 浏览器控制 (Chromium/Firefox/WebKit)             │
│  • 测试执行引擎                                      │
│  • 报告生成 (HTML/JSON)                             │
│  • 截图/视频捕获                                     │
└────────────────────────────────────────────────────┘
```

---

## 📊 数据流

### 1. 自然语言输入流程

```
用户输入
  "测试登录功能，包括成功和失败场景"
            ↓
    Claude分析意图
      • 识别功能: 登录
      • 提取场景: 成功/失败
      • 确定断言: 跳转/错误提示
            ↓
    生成Gherkin
      features/login.feature
            ↓
    生成元数据
      metadata/login.json
            ↓
    生成Playwright代码
      tests/login.spec.ts
            ↓
    执行测试
      npx playwright test
            ↓
    返回结果
      ✅ 2 passed
      ❌ 1 failed
            ↓
    生成报告
      reports/index.html
```

### 2. 视频输入流程

```
用户上传视频
  screen-recording.mp4
            ↓
    Claude Vision分析
      • 提取关键帧
      • 识别UI元素
      • 推断操作步骤
            ↓
    操作序列提取
      [
        {action: "navigate", url: "..."},
        {action: "click", target: "button"},
        {action: "fill", target: "input", value: "..."},
        {action: "assert", type: "url", expected: "..."}
      ]
            ↓
    转换为Gherkin
      (同上流程)
```

---

## 🔄 核心工作流

### Workflow 1: 测试创建

```python
def create_test_from_description(description: str):
    # 1. 意图分析
    intent = claude.analyze(description)
    
    # 2. 生成Gherkin
    gherkin = generate_gherkin(intent)
    write_file("features/test.feature", gherkin)
    
    # 3. 生成元数据
    metadata = generate_metadata(intent)
    write_json("metadata/test.json", metadata)
    
    # 4. 生成Playwright代码
    playwright_code = generate_playwright(gherkin, metadata)
    write_file("tests/test.spec.ts", playwright_code)
    
    # 5. 设置项目(如果首次)
    if not project_exists():
        setup_project()
    
    return {
        "feature_file": "features/test.feature",
        "test_file": "tests/test.spec.ts",
        "status": "ready"
    }
```

### Workflow 2: 测试执行

```python
def execute_tests(test_pattern: str):
    # 1. 定位测试文件
    test_files = find_tests(test_pattern)
    
    # 2. 运行Playwright
    result = run_command(
        f"npx playwright test {test_files} --reporter=html,json"
    )
    
    # 3. 解析结果
    report = parse_results("reports/results.json")
    
    # 4. 展示报告
    display_summary(report)
    
    # 5. 提供截图(如有失败)
    if report.failed > 0:
        show_screenshots(report.failures)
    
    return report
```

### Workflow 3: 自愈修复

```python
def heal_failed_test(test_file: str):
    # 1. 运行测试获取错误
    result = execute_tests(test_file)
    
    if result.failed == 0:
        return "All tests passing"
    
    # 2. 分析失败原因
    for failure in result.failures:
        if "selector" in failure.error:
            # 3. 页面分析
            page_analysis = analyze_current_page(failure.url)
            
            # 4. 查找新选择器
            new_selector = find_alternative_selector(
                old_selector=failure.selector,
                page_content=page_analysis
            )
            
            # 5. 更新测试代码
            update_test_code(
                file=test_file,
                old=failure.selector,
                new=new_selector
            )
            
            # 6. 重新运行验证
            rerun_result = execute_tests(test_file)
            
            if rerun_result.passed:
                return f"✅ Fixed: {failure.test}"
    
    return "Manual review needed"
```

---

## 📁 项目结构

```
test-project/
├── package.json                 # Node依赖
├── playwright.config.ts         # Playwright配置
│
├── features/                    # Gherkin规范
│   ├── login.feature
│   ├── checkout.feature
│   └── profile.feature
│
├── tests/                       # Playwright测试
│   ├── login.spec.ts
│   ├── checkout.spec.ts
│   └── profile.spec.ts
│
├── metadata/                    # JSON元数据
│   ├── login.json
│   ├── checkout.json
│   └── profile.json
│
├── pages/                       # Page Objects (可选)
│   ├── LoginPage.ts
│   └── CheckoutPage.ts
│
└── reports/                     # 测试报告
    ├── index.html
    ├── results.json
    └── screenshots/
        └── failure-1.png
```

---

## 🔧 技术栈

### 核心技术
- **Claude Sonnet 4.5**: AI能力引擎
- **Playwright**: 测试框架
- **Gherkin**: BDD规范语言
- **TypeScript**: 测试脚本语言
- **Node.js**: 运行时环境

### MCP工具
- **Desktop Commander**: 文件和进程管理
- **bash_tool**: 命令执行
- **file_system**: 文件系统操作

### 可选集成
- **Git**: 版本控制
- **GitHub Actions**: CI/CD
- **Allure**: 高级报告

---

## 🎯 关键设计决策

### 1. 为什么选择Gherkin?
✅ 人类可读
✅ 非技术人员友好
✅ 行业标准
✅ 易于维护

### 2. 为什么选择Playwright?
✅ 现代化架构
✅ 跨浏览器支持
✅ 自动等待机制
✅ 活跃社区

### 3. 为什么使用JSON元数据?
✅ 机器可解析
✅ 扩展性强
✅ 便于工具集成
✅ 支持数据驱动

### 4. 为什么本地执行?
✅ 零服务器成本
✅ 数据隐私
✅ 调试便利
✅ 适合MVP

---

## 🚀 扩展性设计

### 当前架构(MVP)
```
单机模式
└─ 适合: 个人/小团队/快速验证
```

### 未来扩展(如需要)
```
1. 云端执行
   └─ 集成Browserless/BrowserStack

2. 分布式运行
   └─ Playwright Grid

3. 多租户SaaS
   └─ 独立系统架构
   
4. 持续集成
   └─ GitHub Actions/GitLab CI
   
5. 企业功能
   └─ SSO/权限/审计
```

---

## 💡 性能优化

### 代码生成
- 使用模板+AI混合 (快速+高质量)
- 缓存相似测试用例
- 并行生成多个测试

### 测试执行
- 启用Playwright并行模式
- 使用headless模式(CI)
- 智能测试筛选(只运行变更相关)

### 自愈机制
- 选择器优先级策略
- 缓存页面分析结果
- 批量修复相似问题

---

## 🔒 安全考虑

### 数据隐私
✅ 本地执行，数据不出本机
✅ 测试凭证本地存储
✅ 视频临时文件自动清理

### 代码安全
✅ 生成代码自动审查
✅ 禁止危险操作
✅ 沙箱环境执行

### 依赖管理
✅ 锁定依赖版本
✅ 定期安全更新
✅ 最小权限原则

---

## 📈 监控与可观测性

### MVP阶段
- 基础日志记录
- 错误追踪
- 使用统计

### 未来增强
- 性能监控
- 测试覆盖率
- 用户行为分析
- 成本追踪

---

**这个架构设计简单、灵活、可扩展，完美适合MVP验证！**
