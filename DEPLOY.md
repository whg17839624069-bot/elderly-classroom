# 老年人课堂 - 部署指南

## 创建时间: 2026-03-24

---

## 🚀 快速部署

### 方式1: 一键部署脚本

```powershell
cd D:\OpenClawData\.openclaw\workspace\projects\elderly-classroom
.\deploy.ps1
```

### 方式2: 手动部署

```powershell
# 1. 进入项目目录
cd D:\OpenClawData\.openclaw\workspace\projects\elderly-classroom

# 2. 登录Cloudflare（首次需要）
wrangler login

# 3. 部署
wrangler pages deploy . --project-name=elderly-classroom
```

---

## 📋 部署前检查清单

- [ ] 所有HTML文件已更新
- [ ] 城市链接已配置
- [ ] 404页面已创建
- [ ] SEO文件已配置 (sitemap.xml, robots.txt)
- [ ] Cloudflare配置已准备 (_headers, _redirects)

---

## 🌐 部署后访问

### 默认地址
```
https://elderly-classroom.pages.dev
```

### 自定义域名配置

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 进入 Pages > elderly-classroom
3. 点击 "Custom domains"
4. 添加域名，如：
   - `elderly-classroom.com`
   - `laonianketang.com`

---

## 📁 项目文件清单

### 网站页面 (18个)
| 文件 | 说明 |
|------|------|
| index.html | 首页 |
| courses.html | 课程列表 |
| course.html | 课程详情 |
| about.html | 关于我们 |
| volunteer.html | 志愿者招募 |
| help.html | 帮助中心 |
| 404.html | 404错误页 |
| city-*.html | 12个城市频道 |

### 功能文件 (4个)
| 文件 | 说明 |
|------|------|
| styles.css | 统一样式表 |
| script.js | JavaScript功能 |
| sitemap.xml | SEO站点地图 |
| robots.txt | 搜索引擎配置 |

### 配置文件 (3个)
| 文件 | 说明 |
|------|------|
| _headers | HTTP头配置 |
| _redirects | URL重定向规则 |
| deploy.ps1 | 部署脚本 |

### 文档文件 (5个)
| 文件 | 说明 |
|------|------|
| README.md | 项目说明 |
| project-plan.md | 项目规划 |
| project-report.md | 完成报告 |
| content-guide.md | 内容指南 |
| DEPLOY.md | 本文件 |

---

## ⚙️ 环境要求

- Node.js 16+
- Wrangler CLI
- Cloudflare账号

---

## 🔧 常见问题

### Q: 部署失败怎么办？
A: 检查以下几点：
1. 是否已登录Cloudflare
2. Wrangler版本是否最新
3. 项目名称是否已被占用

### Q: 如何更新网站？
A: 修改文件后重新运行部署命令即可。

### Q: 如何查看部署日志？
A: 在Cloudflare Dashboard > Pages > 项目 > Deployments 中查看。

---

## 📞 技术支持

- 项目负责人: 王 言
- 项目位置: `D:\OpenClawData\.openclaw\workspace\projects\elderly-classroom\`

---

*部署指南创建: Day 39*
