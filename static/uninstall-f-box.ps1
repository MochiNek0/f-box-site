<#
.SYNOPSIS
    F-Box 卸载脚本 —— 清理运行数据、配置、OCR 模型与临时残留。

.DESCRIPTION
    F-Box 是便携版，没有安装程序，也不写注册表。本脚本只负责清掉它在系统里
    留下的数据目录；程序本体（你自己解压出来的 F-Box.exe）请手动删除 ——
    脚本不知道你把它放在哪儿。

    会删除：
      %APPDATA%\f-box                 浏览器缓存 / Cookie / Flash 游戏存档 / 设置
      %USERPROFILE%\.f-box            录制脚本 / 热键 / 键位映射 / OCR 模型
      %TEMP% 下含 F-Box.exe 的目录    便携版被强制结束后残留的自解压目录
      下载文件夹里的 F-Box-Update.zip 自动更新下载的安装包

    删除前会逐项列出路径和占用大小并要求确认。
    注意：%APPDATA%\f-box 里存着 Flash 游戏存档，删掉等于清空游戏进度。

.NOTES
    从网上下载的脚本会被 PowerShell 执行策略拦下，用下面这条运行最省事：
      powershell -ExecutionPolicy Bypass -File .\uninstall-f-box.ps1

    不需要管理员权限。项目主页：https://github.com/MochiNek0/f-box
#>

[CmdletBinding()]
param()

# 目标路径与大小 --------------------------------------------------------------

function Get-PathSize {
    param([string]$Path)

    $sum = (Get-ChildItem -LiteralPath $Path -Recurse -Force -File -ErrorAction SilentlyContinue |
        Measure-Object -Property Length -Sum).Sum
    if (-not $sum) { $sum = 0 }
    '{0,8:N1} MB' -f ($sum / 1MB)
}

# 「下载」文件夹可能被搬到 OneDrive 或别的盘，优先读已知文件夹的真实位置。
function Get-DownloadsFolder {
    $key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders'
    $guid = '{374DE290-123F-4565-9164-39C4925E467B}'
    $raw = (Get-ItemProperty -Path $key -Name $guid -ErrorAction SilentlyContinue).$guid
    if ($raw) { return [Environment]::ExpandEnvironmentVariables($raw) }
    return (Join-Path $env:USERPROFILE 'Downloads')
}

# 先确认 F-Box 没在跑 ----------------------------------------------------------

$running = @(Get-Process -Name 'F-Box' -ErrorAction SilentlyContinue)
if ($running.Count -gt 0) {
    Write-Host ''
    Write-Host "检测到 F-Box 正在运行（$($running.Count) 个进程）。" -ForegroundColor Yellow
    Write-Host '提示：老板键（默认 Esc）只是把窗口藏起来，进程还在。' -ForegroundColor DarkGray
    $kill = Read-Host '强制结束这些进程并继续？(y/N)'
    if ($kill -eq 'y') {
        $running | Stop-Process -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 2
    }
    else {
        Write-Host '已取消。请先正常退出 F-Box，再运行本脚本。' -ForegroundColor Yellow
        return
    }
}

# 收集要删的东西 ---------------------------------------------------------------

$targets = New-Object System.Collections.Generic.List[string]
$targets.Add((Join-Path $env:APPDATA 'f-box'))
$targets.Add((Join-Path $env:USERPROFILE '.f-box'))
$targets.Add((Join-Path (Get-DownloadsFolder) 'F-Box-Update.zip'))

# 自解压残留目录名字是随机的，只认里面确实有 F-Box.exe 的，避免误删别人的临时文件。
Get-ChildItem -LiteralPath $env:TEMP -Directory -ErrorAction SilentlyContinue |
    Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'F-Box.exe') } |
    ForEach-Object { $targets.Add($_.FullName) }

$found = @($targets | Where-Object { Test-Path -LiteralPath $_ })

if ($found.Count -eq 0) {
    Write-Host ''
    Write-Host '没有找到任何 F-Box 数据，应该已经清理过了。' -ForegroundColor Green
    Write-Host '别忘了 F-Box.exe 本体要自己删 —— 就是你当初解压出来的那个文件夹。'
    return
}

# 列出来，让用户确认 -----------------------------------------------------------

Write-Host ''
Write-Host '将要删除以下内容：' -ForegroundColor Cyan
foreach ($item in $found) {
    Write-Host ('  {0}   {1}' -f (Get-PathSize $item), $item)
}
Write-Host ''
Write-Host '注意：%APPDATA%\f-box 里存着 Flash 游戏存档，删掉等于清空游戏进度。' -ForegroundColor Yellow
Write-Host '      要保留进度请先备份这个目录，再回来运行脚本。' -ForegroundColor Yellow
Write-Host ''

$answer = Read-Host '确认删除？(y/N)'
if ($answer -ne 'y') {
    Write-Host '已取消，没有删除任何内容。' -ForegroundColor Yellow
    return
}

# 动手 -------------------------------------------------------------------------

Write-Host ''
$failed = 0
foreach ($item in $found) {
    try {
        Remove-Item -LiteralPath $item -Recurse -Force -ErrorAction Stop
        Write-Host "  已删除   $item" -ForegroundColor Green
    }
    catch {
        $failed++
        Write-Host "  删除失败 $item" -ForegroundColor Red
        Write-Host "           $($_.Exception.Message)" -ForegroundColor DarkGray
    }
}

Write-Host ''
if ($failed -gt 0) {
    Write-Host "有 $failed 项没删掉，通常是文件仍被占用。" -ForegroundColor Yellow
    Write-Host '确认 F-Box 已完全退出（任务管理器里没有 F-Box.exe）后重跑一次。' -ForegroundColor Yellow
    Write-Host ''
}

Write-Host '数据清理完成。还剩两件事需要你手动做：' -ForegroundColor Cyan
Write-Host '  1. 删掉 F-Box.exe 本体 —— 就是你当初解压出来的那个文件夹。'
Write-Host '  2. 如果不再需要 Flash，到 Windows 设置的「应用」里单独卸载 PPAPI'
Write-Host '     Flash Player。F-Box 全程没有改动过它。'
Write-Host ''
