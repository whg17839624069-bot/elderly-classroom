# 老年人课堂 - Cloudflare Pages 部署脚本
# 创建时间: 2026-03-24
# 用法: 在PowerShell中运行 .\deploy.ps1

param(
    [string]$ProjectName = "elderly-classroom",
    [switch]$SkipBuild
)

Write-Host "🦉 老年人课堂部署脚本" -ForegroundColor Green
Write-Host "========================" -ForegroundColor Green
Write-Host ""

# 设置项目目录
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

Write-Host "📁 项目目录: $ScriptDir" -ForegroundColor Cyan

# 检查Wrangler
Write-Host ""
Write-Host "🔍 检查Wrangler..." -ForegroundColor Yellow

try {
    $wranglerVersion = wrangler --version 2>&1
    Write-Host "✅ Wrangler已安装: $wranglerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Wrangler未安装" -ForegroundColor Red
    Write-Host "正在安装Wrangler..." -ForegroundColor Yellow
    npm install -g wrangler
}

# 检查登录状态
Write-Host ""
Write-Host "🔍 检查Cloudflare登录状态..." -ForegroundColor Yellow

$loginCheck = wrangler whoami 2>&1
if ($loginCheck -match "not authenticated") {
    Write-Host "❌ 未登录Cloudflare" -ForegroundColor Red
    Write-Host ""
    Write-Host "请运行以下命令登录:" -ForegroundColor Yellow
    Write-Host "  wrangler login" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "登录后重新运行此脚本。" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ 已登录Cloudflare" -ForegroundColor Green

# 显示部署信息
Write-Host ""
Write-Host "📋 部署信息:" -ForegroundColor Cyan
Write-Host "   项目名称: $ProjectName"
Write-Host "   部署目录: $ScriptDir"
Write-Host ""

# 列出将要部署的文件
Write-Host "📄 将要部署的文件:" -ForegroundColor Cyan
$files = Get-ChildItem -Path . -File | Where-Object { $_.Extension -in '.html', '.css', '.js', '.xml', '.txt', '.md' -or $_.Name -in '_headers', '_redirects' }
$files | ForEach-Object { Write-Host "   - $($_.Name)" -ForegroundColor Gray }
Write-Host ""
Write-Host "   共 $($files.Count) 个文件" -ForegroundColor Gray
Write-Host ""

# 确认部署
$confirm = Read-Host "是否继续部署? (Y/n)"
if ($confirm -eq 'n' -or $confirm -eq 'N') {
    Write-Host "部署已取消。" -ForegroundColor Yellow
    exit 0
}

# 开始部署
Write-Host ""
Write-Host "🚀 开始部署..." -ForegroundColor Yellow
Write-Host ""

wrangler pages deploy . --project-name=$ProjectName --commit-dirty=true

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================" -ForegroundColor Green
    Write-Host "✅ 部署成功!" -ForegroundColor Green
    Write-Host "========================" -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 网站访问地址:" -ForegroundColor Cyan
    Write-Host "   https://$ProjectName.pages.dev" -ForegroundColor White
    Write-Host ""
    Write-Host "📝 后续步骤:" -ForegroundColor Yellow
    Write-Host "   1. 访问网站确认部署成功"
    Write-Host "   2. 在Cloudflare配置自定义域名（可选）"
    Write-Host "   3. 添加课程内容"
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ 部署失败" -ForegroundColor Red
    Write-Host "请检查错误信息并重试。" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "完成!" -ForegroundColor Green
