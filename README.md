## txs_h5

投销/营销相关 H5 项目（Vue2 + Vue CLI 3）。

### 技术栈

- **框架**：Vue 2、Vue Router、Vuex  
- **UI**：Mint UI、iView（项目内同时存在）  
- **请求**：Axios（封装在 `src/libs/axios.js`）  
- **样式**：Less + Sass（主题在 `src/theme/myTheme.scss`）  
- **适配**：`lib-flexible` + `postcss-px2rem`（`remUnit: 37.5`）

### 环境要求

- **Node.js**：建议 14.x（项目依赖较老：`node-sass@4.x`，Node 16+ 可能需要额外处理/降级 Node）
- **npm**：建议与 Node 配套版本

### 本地启动

1) 安装依赖：

```bash
npm install
```

2) 设置运行环境变量（用于选择接口地址）：

本项目通过 `process.env.VUE_APP_ENV` 选择接口环境，见 `src/config/index.js`：

- `dev`：`https://api.xingxiao100.com/crm_txs_h5_test/api/`
- `test`：`https://api.xingxiao100.com/crm_txs_h5_test/api/`
- `prod`：`https://api.xingxiao100.com/crm_txs_h5/api/`

由于仓库内未提供 `.env.*` 文件，请在启动前自行注入 `VUE_APP_ENV`：

- Windows PowerShell：

```powershell
$env:VUE_APP_ENV="dev"
npm run dev
```

- macOS / Linux：

```bash
VUE_APP_ENV=dev npm run dev
```

3) 启动开发服务器：

```bash
npm run dev
```

说明：

- **默认端口**：`80`（脚本：`vue-cli-service serve --port 80`，配置：`vue.config.js`）
- 如果 80 端口被占用，请修改 `package.json` 的 `dev` 脚本或 `vue.config.js` 的 `devServer.port`

### 构建

- **测试环境构建**：

```bash
npm run build:test
```

- **生产环境构建**：

```bash
npm run build:prod
```

构建产物默认输出到 `dist/`，且 **不会生成 sourcemap**（`vue.config.js` 中 `productionSourceMap: false`）。

### 线上静态资源路径（BASE_URL）

项目在 `vue.config.js` 中使用 `process.env.BASE_URL` 作为 `baseUrl`（Vue CLI 3 旧字段）。

- **本地调试**：通常用 `'/'`
- **部署到子路径**：需要设置为线上子路径（例如 `'/txs_h5/'`）

示例（PowerShell）：

```powershell
$env:BASE_URL="/"
$env:VUE_APP_ENV="test"
npm run build:test
```

### 部署（现有脚本）

仓库提供了两个部署脚本（适用于 Linux 服务器环境）：

- `deploytest.sh`：`npm run build:test` → 上传 `dist/` 到 OSS `txs_h5_test/` → `pm2 restart txs_h5_test`
- `deployprod.sh`：`npm run build:prod` → 上传 `dist/` 到 OSS `txs_h5/` → `pm2 restart txs_h5`

脚本依赖：

- `ossutile64`（用于上传 OSS）
- `pm2`

### 生产静态服务（Koa）

根目录 `server.js` 提供了一个简单的 Koa 静态服务，用于托管 `dist/` 并支持 SPA 回退到 `index.html`。

端口逻辑（注意：依赖 `process.env.PWD`，主要面向 Linux 环境）：

- 若 `PWD` 包含 `test` → `7524`
- 否则 → `7028`

### 目录结构（简要）

- `src/api/`：接口封装
- `src/config/`：业务配置（接口 baseUrl、微信配置等）
- `src/libs/`：工具与请求封装（`axios.js` 为核心）
- `src/router/`：路由
- `src/store/`：Vuex
- `src/view/`：页面与业务模块

### 功能模块（按页面/路由归类）

> 以路由 `src/router/routers.js` 和 `src/view/app/` 下页面为准。

- **主框架（底部 Tab）**
  - **首页（课程）**：课程列表、课程/日期筛选、进入课程详情
  - **课表**：已报名课程列表、未签到/已签到切换、微信扫码签到
  - **我的**：个人资料入口、全部订单、优惠券入口、成长值与每日打卡

- **课程相关**
  - **课程详情**：课程介绍/报名成员/教师简介 Tab、微信分享、购买/拼团购买、兑换课程（弹窗）

- **交易/订单**
  - **支付**：选择优惠券抵扣、微信支付、支付成功/失败提示、失败自动取消合同
  - **订单列表**：全部订单查看

- **优惠券**
  - **我的优惠券**：优惠券列表查看
  - **领取优惠券**：通过链接参数 `coupon_id` 领取/查看优惠券详情（路由：`/couponObtain/:coupon_id`）

- **拼团**
  - **拼团购买**：拼团下单/拼团状态展示（路由：`/groupbuy/:schedule_id/:group_id`）

- **用户/注册**
  - **注册**：首次进入/未绑定手机号时引导注册（路由：`/register/:schedule_id/:group_id`）
  - **编辑资料**：完善实名等信息（路由：`/user/:schedule_id/:group_id`）

- **问卷**
  - **问卷页**：按 `id` 渲染问卷（路由：`/questionnaire/:id`）

- **分享/落地页**
  - **图片分享**：生成/展示分享图（路由：`/saveimg`）
  - **错误页**：401/404/500，以及“课程或活动已结束”提示页（`/error`）

### 常见问题

- **启动时报接口地址为空/请求走当前域名**：检查是否已设置 `VUE_APP_ENV`，否则 `src/libs/axios.js` 中 `baseURL` 可能取不到值。
- **80 端口无法启动**：请修改 `package.json` 的 `dev` 脚本端口，或修改 `vue.config.js` 的 `devServer.port`。
- **`node-sass` 安装失败**：优先尝试切到 Node 14；若必须升级 Node，请考虑迁移到 `sass`（Dart Sass）并调整依赖（需要评估改动范围）。

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)
