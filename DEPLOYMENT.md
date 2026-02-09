# 🚀 Vercel 部署指南

## 步骤 1: 推送代码到 GitHub

```bash
# 1. 添加所有文件
git add .

# 2. 提交
git commit -m "Ready for deployment"

# 3. 推送到 GitHub
git push -u origin main
```

如果还没有远程仓库，先创建：
```bash
git remote add origin https://github.com/Ireliaww/Personal-Webpage.git
git branch -M main
git push -u origin main
```

## 步骤 2: 在 Vercel 部署

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 选择 `Personal-Webpage` 仓库
   - 点击 "Import"

3. **配置项目**
   - **Project Name**: `chenyu-portfolio` (或你喜欢的名字)
   - **Framework Preset**: Next.js (自动检测)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (默认)
   - **Output Directory**: `.next` (默认)

4. **环境变量** (可选)
   - 如果聊天功能需要 API key，添加：
     - Name: `GEMINI_API_KEY`
     - Value: (你的 API key)

5. **部署**
   - 点击 "Deploy"
   - 等待 2-3 分钟

## 步骤 3: 访问网站

部署成功后，你会得到一个 URL：
- `https://chenyu-portfolio.vercel.app` (或其他名字)

## 🌐 绑定自定义域名 (可选)

### 购买域名
推荐平台：
- **Namecheap**: chenyuwang.com (~$12/年)
- **Cloudflare**: 按成本价
- **Google Domains**: 界面友好

### 在 Vercel 添加域名
1. 项目设置 → Domains
2. 输入你的域名 (例如: `chenyuwang.com`)
3. 按照提示在域名提供商处添加 DNS 记录：
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. 等待 DNS 传播 (通常几分钟到几小时)
5. Vercel 自动配置 HTTPS

## ⚡ 自动部署

现在每次推送到 `main` 分支，Vercel 会自动重新部署！

```bash
# 更新网站
git add .
git commit -m "Update content"
git push
# Vercel 会自动部署新版本
```

## 📊 监控

Vercel Dashboard 提供：
- 部署历史
- 访问分析
- 性能指标
- 错误日志

## 🔧 常见问题

### 部署失败？
检查构建日志，常见原因：
- TypeScript 错误
- 缺少依赖
- 环境变量未设置

### 聊天功能不工作？
确保在 Vercel 设置了 `GEMINI_API_KEY` 环境变量

### 想要预览？
Vercel 为每个 PR 创建预览部署，URL 格式：
`https://personal-webpage-git-branch-name-username.vercel.app`

---

**完成！** 🎉 你的作品集现在已经上线了！
