# 小红书运营数据复盘看板

## 标准文件指引

- **开发需求**: [docs/requirements.md](docs/requirements.md)
- **技术规范**: [docs/tech-spec.md](docs/tech-spec.md)
- **设计规范**: [docs/design-spec.md](docs/design-spec.md)
- **执行步骤**: [docs/implementation-steps.md](docs/implementation-steps.md)
- **开发日志**: [dev-logs/](dev-logs/)

## 工作说明

1. 每次开发前，阅读 `docs/implementation-steps.md` 确认当前阶段和进度
2. 完成一个阶段的全部步骤后，在 `dev-logs/` 创建或更新当日日志，记录完成事项和待办
3. 严格遵守 `docs/requirements.md` 的功能范围，不做额外发挥
4. UI 实现参照 `docs/design-spec.md` 的规范
5. 技术决策参考 `docs/tech-spec.md`

## 项目链接

- **GitHub**: https://github.com/JimHuang423/xiaohongshu-dashboard
- **Netlify（生产环境）**: https://glistening-starburst-235f39.netlify.app
- **Netlify 管理后台**: https://app.netlify.com/projects/glistening-starburst-235f39

## 常用命令

```bash
npm run dev                    # 启动开发服务器 (http://localhost:5173)
npm run build                  # 构建生产版本
npx vite preview               # 预览生产构建
npx tsx scripts/init-data.ts   # 更新数据后重新导入
git push                       # 推送代码 → Netlify 自动部署
```
