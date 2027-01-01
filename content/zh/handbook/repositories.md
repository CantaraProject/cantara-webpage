---
title: 设置存储库
linkTitle: 存储库
description: 添加文件夹、公共存储库、GitHub 仓库和 ZIP 压缩包。
weight: 30
part: 1
---

Cantara 从**存储库**读取诗歌和其他文件。存储库可以是电脑上的文件夹，也可以是网上的资料集。您可以同时使用任意多个，所有内容会合并显示在选择窗口的同一个列表中。

请在 *设置 → 存储库* 中管理存储库。

{{< shot name="sources" alt="设置中的存储库部分，标出四个按钮" >}}
1. *添加远程存储库*：通过网址添加 ZIP 压缩包。
2. *添加公共存储库*：选择现成的公有领域存储库。
3. *添加 GitHub 存储库*：添加 GitHub 上的存储库。
4. *刷新存储库*：重新读取全部存储库，并从网上获取最新内容。
{{< /shot >}}

安装版在这里还有 *添加文件夹* 按钮。

## 电脑上的文件夹

普通文件夹最简单。单击 *添加文件夹* 选择文件夹，Cantara 会找出其中所有可读的文件，子文件夹最多查找六层。

只有这类文件夹和 [Cantara 服务器](handbook/server-use)上的资料库可以写入。如果要新建诗歌，至少需要其中一种。

> [!TIP]
> 把文件夹放在 Nextcloud 之类的同步网盘中，教会的每台电脑就会有相同的诗歌。

## 公共存储库

目前有两个：德文诗歌（主要选自德国新教的《Evangelisches Gesangbuch》和《Glaubenslieder》）和英文圣诗。列表独立于软件维护，将来增加新的存储库时，您不必更新 Cantara。

其中的诗歌应当属于公有领域，具体由各存储库的维护者负责。对外传播之前，请自行确认版权。

> [!NOTE]
> 目前还没有公共的中文存储库。您可以按[编辑诗歌](handbook/songs#new)一章的说明录入中文诗歌，也欢迎[为大家建立一个](help)。

## GitHub 与 ZIP 压缩包

添加 GitHub 存储库时，输入 `所有者/名称` 或完整网址。私有仓库还需要个人访问令牌，公开仓库则把这一栏留空。

添加 ZIP 压缩包时，输入文件的网址即可。

这两类内容都会保存在您的设备上，没有网络也能使用，但不能修改。如果要修改其中的诗歌，请先把它复制到自己的文件夹，方法见[编辑诗歌](handbook/songs#move)。

## 支持的文件类型 {#filetypes}

| 内容 | 扩展名 |
|---|---|
| 诗歌 | `.song`、`.song.yml`、`.song.yaml`、`.ccli`（CCLI SongSelect）、`.sng`（SongBeamer） |
| 图片 | `.png`、`.jpg`、`.jpeg` |
| 视频 | `.mp4`、`.m4v`、`.webm`、`.ogv`、`.mov` |
| 演示文件 | `.pdf`、`.pptx`、`.ppsx`、`.pptm`、`.ppsm`、`.potx`、`.odp`、`.otp` |
| Markdown | `.md` |
| [圣经译本](handbook/bible) | `.bible.json`、`.osis`、`.osis.xml`、`.usfm`、`.sfm`、`_usfm.zip`、`.usfm.zip` |

从 CCLI SongSelect 下载的文件扩展名通常是 `.txt`。请改为 `.ccli`，Cantara 才能识别。

## 列表中的图标

每个条目旁的图标表示它的位置：在本设备上、在云端，或两处都有。音符图标表示这首诗歌带有乐谱。如果几个存储库中有同一首诗歌，Cantara 会尽量只显示一次。
