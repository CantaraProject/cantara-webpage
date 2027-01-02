---
title: "About the project"
linkTitle: "About"
description: "How Cantara came about and what the project aims to do."
---

The idea for Cantara was born in 2015 in a Protestant youth group in Chemnitz, Germany. The group wanted to be able to choose songs quickly at a Christian camp and project them for everyone to sing together. It was important to have a simple song format that allowed lyrics to be added quickly, even on the spur of the moment.
At the end of 2015, Jan Martin Reckel released version 1.0 and made it available to churches.

From 2018, Cantara was used at SMD Chemnitz (a Christian student group in Germany) and developed steadily, mainly through the joint work of several computer science students.
From 2020, Cantara was made available on GitHub and in various online repositories such as Snap, Winget and Flathub. This was the beginning of its worldwide distribution. Today, version 2.0 is known to be used by churches in China, Chile, the USA, Ukraine, the Netherlands and Germany.

{{< shot name="cantara2-chile" class="narrow" alt="Church interior during a service: a Spanish hymn verse is projected onto the wall above the pulpit" >}}
Cantara 2 during a service in a church in Chile
{{< /shot >}}

Cantara 1 and 2 are written in Lazarus and Free Pascal. Although these are great projects and programming languages, they have their limits: support for smartphones and WebAssembly is difficult to implement. It also became increasingly clear that web-based rendering offers many advantages, especially if the software was to be extended with further display options and formats.

{{< shot name="cantara2" alt="Cantara 2 during a presentation: the selected songs on the left, the slides in the middle, the preview with “Amazing Grace” on the right" >}}
Cantara 2 during a presentation
{{< /shot >}}

From 2023, version 3 was therefore planned as a completely new development. Rust and Dioxus with Pico CSS emerged as suitable candidates. The CantaraProject was founded to bring the various repositories and projects together, and the first step was to rewrite the existing features from scratch in Rust.
Thanks to the rapid progress of large language models, the development of Cantara 3 sped up considerably from mid-2026, so that the first beta version will be released in January 2027.

Cantara is developed with the aim of supporting church services with software that is stable and simple and yet covers every function needed, and so of helping churches in their worship. May all of this be done to the glory of God. Soli Deo Gloria!
