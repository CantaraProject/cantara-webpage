---
title: 安装
description: 在 Windows、macOS、Linux 和 Android 上安装 Cantara，或在浏览器中使用。
weight: 20
part: 1
---

所有安装包都在[发布页面](https://github.com/CantaraProject/Cantara/releases)上。[下载](download)页面说明了各系统应该选择哪个文件。

## Windows

Cantara 支持 Windows 10 和 11。

1. 下载文件名以 `windows-x64-setup.exe` 结尾的文件。
2. 打开文件，按提示安装。
3. 从“开始”菜单启动 Cantara。

Cantara 使用微软的 WebView2 组件显示界面，多数电脑已经装有该组件。如果没有，安装程序会从网上下载。电脑无法上网时，请选择文件名带 `with-webview2` 的较大安装包，其中已包含全部内容。

## macOS

需要 macOS 11 或更新版本。Apple 芯片的 Mac 选择 `arm64` 文件，Intel 处理器的 Mac 选择 `x86_64` 文件。

1. 打开 `.dmg` 文件，把 Cantara 拖入“应用程序”文件夹。
2. 如果 macOS 首次启动时拒绝打开，请右键单击 Cantara，选择“打开”。

如果仍然无法打开，可以在终端中运行以下命令解除限制：

```bash
xattr -dr com.apple.quarantine /Applications/Cantara.app
```

## Linux

安装包适用于 x86-64 处理器。

### Debian 和 Ubuntu

`.deb` 包适用于 Debian 12 及以上、Ubuntu 22.04 及以上。请在下载文件所在的文件夹中运行：

```bash
sudo apt install ./cantara_*_amd64.deb
```

### AppImage

AppImage 可在其他大多数发行版上运行，要求 glibc 2.35 或更新版本。先赋予执行权限，再启动：

```bash
chmod +x Cantara-*-x86_64.AppImage && ./Cantara-*-x86_64.AppImage
```

### Flatpak

```bash
flatpak install ./Cantara-*-x86_64.flatpak
```

所需的 GNOME 运行环境会从 Flathub 下载。

## Android

Cantara 支持 Android 7 及以上的手机和平板。

1. 在设备上打开 `.apk` 文件。Android 会询问是否允许安装此来源的应用。
2. Cantara 启动时会请求访问文件的权限。点按 *允许访问*，然后在 Android 设置中允许它管理所有文件。没有这项权限，Cantara 能看到文件夹，却看不到里面的诗歌。

在 Android 上，幻灯片通过网络传到投影仪：连接投影仪的电脑打开 Cantara 显示的网址即可，方法见[网络中的其他设备](handbook/network#watching)。

如果新版本无法覆盖安装，需要先卸载旧版本。卸载前请导出想保留的设计和流程。

## 在浏览器中使用 {#browser}

[浏览器版](https://cantaraproject.github.io/Cantara/)无需安装，自带公有领域的诗歌。演示会在新标签页中打开。如果没有出现，多半是浏览器拦截了弹出窗口。

与安装版相比，它有以下限制：

- 不能读取电脑上的文件夹，也不能在其中保存。导出的文件会进入下载文件夹。
- 不能在本地网络中投放和控制演示。
- 不能把流程导出为 PDF。
- 添加 GitHub 存储库可能失败，因为浏览器不一定允许从 GitHub 读取数据。
- eBible.org 的圣经译本要先下载，再[手动添加文件](handbook/bible#add)。

[Cantara 服务器](handbook/server-use)提供的浏览器版功能更多，它使用服务器上的资料库，并把修改保存在那里。

## 界面语言 {#language}

Cantara 使用系统的语言。如需更换，请打开 *设置 → 用户界面*，修改立即生效。诗歌不受影响。

在同一个地方，可以用 *默认视图* 决定 Cantara 启动时打开选择窗口还是详细视图。如果主要用 Cantara 查找诗歌，这样可以少点一次。

## 自行编译

从源代码编译需要较新的 Rust：

```bash
git clone https://github.com/CantaraProject/Cantara.git
cd Cantara
cargo build --release
```

其他要求见[源代码中的 README](https://github.com/CantaraProject/Cantara#installation)。
