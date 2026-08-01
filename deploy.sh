#!/bin/bash
# ============================================================
# 光之战士学习工作台 - 一键 GitHub Pages 部署脚本
# 使用方法: bash deploy.sh
# ============================================================

set -e

GITHUB_USER="shitou-git"
GITHUB_TOKEN="${GITHUB_TOKEN:?请设置 GITHUB_TOKEN 环境变量}"
REPO_NAME="xuexi"

echo "========================================"
echo "  光之战士学习工作台 - GitHub 部署"
echo "========================================"
echo ""

# 1. 创建 GitHub 仓库
echo "[1/5] 创建 GitHub 仓库..."
curl -s -X POST \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"${REPO_NAME}\",\"description\":\"光之战士学习工作台 - 奥特曼主题二年级学习系统\",\"private\":false,\"has_pages\":true}" > /dev/null 2>&1 || echo "仓库可能已存在，跳过创建"

# 2. 克隆仓库
echo "[2/5] 克隆仓库..."
rm -rf ${REPO_NAME} 2>/dev/null || true
git clone "https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git" ${REPO_NAME} 2>/dev/null || {
  git init ${REPO_NAME}
  cd ${REPO_NAME}
  git remote add origin "https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git"
  cd ..
}

# 3. 解压代码
echo "[3/5] 复制代码文件..."
cp -r index.html assets/ docs/ frontend/ .gitignore ${REPO_NAME}/ 2>/dev/null || true

# 4. 提交并推送
echo "[4/5] 提交并推送代码..."
cd ${REPO_NAME}
git add -A
git commit -m "光之战士学习工作台 - 完整版" 2>/dev/null || echo "无需提交"
git push -u origin main --force 2>&1 || echo "推送失败，请检查网络连接"

# 5. 配置 GitHub Pages
echo "[5/5] 配置 GitHub Pages..."
curl -s -X POST \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${GITHUB_USER}/${REPO_NAME}/pages" \
  -d '{"source":{"branch":"main","path":"/"}}' > /dev/null 2>&1

echo ""
echo "========================================"
echo "  部署完成！"
echo "  访问地址: https://${GITHUB_USER}.github.io/${REPO_NAME}/"
echo "  (可能需要等待 1-2 分钟才能生效)"
echo "========================================"
