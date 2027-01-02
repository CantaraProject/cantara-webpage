---
title: "关于本项目"
linkTitle: "关于"
description: "Cantara 的由来和项目的目标。"
---

Cantara 的构想始于 2015 年，源自德国开姆尼茨的一个新教青年小组。他们希望在基督徒营会中能快速选出诗歌，并用投影仪投出来供大家一同颂唱。为此，需要一种简单的诗歌格式，可以快速甚至临时添加歌词。

2015 年底，Jan Martin Reckel 发布了 1.0 版，供各教会使用。

从 2018 年起，Cantara 在 SMD Chemnitz（德国的一个基督徒学生团体）中使用，并不断得到改进，这主要归功于多位计算机专业学生的合作。

从 2020 年起，Cantara 在 GitHub 以及 Snap、Winget、Flathub 等多个在线软件仓库上提供，由此开始传播到世界各地。据我们所知，如今中国、智利、美国、乌克兰、荷兰和德国都有教会在使用 2.0 版。

{{< shot name="cantara2-chile" class="narrow" alt="礼拜中的教堂内景：讲台上方的墙上投影着一段西班牙语诗歌" >}}
Cantara 2 在智利一间教堂的礼拜中使用
{{< /shot >}}

Cantara 1 和 2 是用 Lazarus 和 Free Pascal 编写的。它们都是很棒的项目和编程语言，但也有局限：很难实现对智能手机和 WebAssembly 的支持。此外，基于网页技术的显示方式有许多优点，这一点也越来越明显，尤其是在要为软件增加更多显示方式和格式的时候。

{{< shot name="cantara2" alt="Cantara 2 放映时的界面：左侧是已选诗歌，中间是幻灯片，右侧是《Amazing Grace》的预览" >}}
Cantara 2 放映时的界面
{{< /shot >}}

因此，从 2023 年起开始计划重新开发第 3 版，Rust 和 Dioxus 加上 Pico CSS 成为合适的选择。为了把各个代码仓库和项目集中起来，CantaraProject 应运而生，并首先用 Rust 完全重写原有的功能。

得益于大语言模型的快速发展，Cantara 3 的开发从 2026 年年中起大大加快，第一个测试版将于 2027 年 1 月发布。

开发 Cantara 的目标，是以稳定、简单而又功能齐全的软件来支持教会聚会，从而在敬拜赞美上帮助各教会。愿这一切都归荣耀给神。Soli Deo Gloria！
