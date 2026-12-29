---
title: 遇到问题时
linkTitle: 故障排除
description: 常见问题的解答，以及设置文件和日志的位置。
weight: 15
part: 5
---

## 诗歌与文件

### 列表中找不到某首诗歌

- 检查[扩展名](handbook/repositories#filetypes)。`.txt` 文件不会被识别。
- 在 *Settings → Repositories* 中单击 *Refresh repositories*。
- 如果文件在六层以上的子文件夹中，Cantara 找不到它。
- 在 Android 上，Cantara 需要[访问所有文件的权限](handbook/installation#android)。

### 没有“New element”，或无法使用

Cantara 需要可以写入的位置，请添加电脑上的一个文件夹作为诗歌库。公共的浏览器版不能新建内容。

### 视频一直黑屏

通常是格式的问题。请把视频转换为 H.264 编码的 MP4。如果在 Linux 上仍然无效，可能是发行版缺少 GStreamer 插件。AppImage 版已经包含这些插件。

## 屏幕

### 幻灯片出现在错误的屏幕上

请在操作系统中选择“扩展”显示模式，不要选择“复制”。然后在[屏幕设置](handbook/presenting#screens)中指定窗口的位置。

### 之后才连接投影仪

在屏幕设置中单击 *Refresh*。如果演示已经开始，单击 *Apply now* 移动窗口。

## 网络

### 其他设备打不开网址

- 两台设备必须在同一个网络中。访客无线网络往往与主网络隔离。
- 网址以 `http://` 开头，不是 `https://`。
- 电脑的防火墙必须放行所用端口，默认是 8420。
- 有些路由器会阻止设备互相访问，这项设置常叫“AP 隔离”或“客户端隔离”。

### 没有设置密码，控制台却要求输入密码

没有密码时，控制台只能通过 Cantara 显示的那个网址打开。如果想使用其他网址，请设置密码。

### 无法保存服务器上的修改

您可能只有读取权限，请联系服务器管理员。如果登录已过期，请在设置中重新登录。

## 设置

### 设置文件的位置 {#settings-folder}

| 系统 | 文件夹 |
|---|---|
| Windows | `%LOCALAPPDATA%\cantara` |
| macOS | `~/Library/Application Support/cantara` |
| Linux | `~/.config/cantara` |
| Linux（Flatpak） | `~/.var/app/app.cantara.Cantara/config/cantara` |

文件名是 `settings.json`。复制之前请先退出 Cantara。诗歌不在这里，而在您的诗歌库中。

### Cantara 提示无法读取设置

这时 Cantara 会使用上次正常启动时的设置，如果没有，就使用默认设置。损坏的文件会保留，提示中写有它的名称。您的诗歌不受影响。

## 日志

如果问题一直存在，请在 *Settings → About the program* 中单击 *Save the log…* 保存日志，并[报告问题](help)。
