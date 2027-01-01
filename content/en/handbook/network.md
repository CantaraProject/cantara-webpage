---
title: Other devices on the network
linkTitle: Other devices
description: Show and control presentations on the local network, use the team view and stage monitors.
weight: 100
part: 4
---

The installed Cantara can pass a presentation on to phones, tablets and computers on the same wireless or wired network. These devices need nothing but a browser.

## Switching it on {#watching}

In the selection window, open the section *Show and control on other devices* under *General*.

{{< shot name="share" class="narrow" alt="Sharing section with switches for the local network and the server" >}}
1. *For watching* shares the slides.
2. The other devices open this address in the browser. A click copies it.
3. *For controlling (console)* shares the presenter console.
4. *Cantara server* shares the presentation over the internet, see [Using a Cantara server](handbook/server-use#share).
{{< /shot >}}

Each purpose has its own address. In this example, `192.168.1.20` stands for the computer running Cantara:

| Purpose | Address |
|---|---|
| Watching | `http://192.168.1.20:8420` |
| Controlling | `http://192.168.1.20:8420/console` |
| Playing and singing along | `http://192.168.1.20:8420/teamview` |

You can turn on the switches before the presentation. The devices then wait until it begins.

## Passwords

Watching, controlling and the team view each have a password of their own, which you set either when switching them on or under *Settings → Network*. You can also change the port there if necessary.

> [!WARNING]
> Without a password, anyone on the same network can open the shared page, including the console. Always set a password for controlling if guests use the Wi-Fi too. The transmission itself is not encrypted.

## Controlling from a phone

The address with `/console` opens the same presenter console as on the computer. This lets the pianist, for example, turn the slides from a tablet. Several people can control the presentation at the same time.

## The team view {#teamview}

The team view is meant for everyone who plays and sings. It does not control the presentation.

{{< shot name="team" alt="Team view with three controls marked" >}}
1. The arrows page through the elements.
2. *Follow the presentation* keeps up with what is happening in the room and highlights the current verse in red. Paging by hand switches this off.
3. Everyone sets the size for themselves. The device remembers it.
{{< /shot >}}

In between, you choose what to see: *Notation*, *Text*, *Text with chords*, *Slides* or the *Overview*.

### Notes in compact form or one after the other {#notation-layout}

There are two ways to show the notes:

{{< shot name="team-notes" alt="Team view with the As sung layout, the current verse outlined in red" >}}
1. *Compact* shows every melody only once, with all verses under it, as in a hymnal. The song takes up little space, and you hardly have to scroll.
2. *As sung* writes out all verses and refrains one after the other, with every repetition. Only the words that are due appear under the notes.
{{< /shot >}}

*Compact* is right if you know the song and want to keep an overview. *As sung* is more comfortable with many verses or an unusual order, because you simply read from top to bottom. In both layouts, following the presentation highlights what is being sung. On narrow screens, the two are combined in one selection field, for example as *Notation · Compact*.

### Text with chords and columns {#chords}

{{< shot name="team-chords" alt="Team view with chords above the text in two columns" >}}
1. *Text with chords* puts the chords above the syllables. This is offered for songs that contain chords and a melody.
2. The slider *Width of the columns* makes notes and text narrower. If there is enough room, several columns stand side by side and you scroll less.
{{< /shot >}}

The button with the double arrow opens the slider, which is always visible on very wide screens. The device remembers size and width for each display separately.

On the computer running Cantara, open the view with *Open the team view*. As long as no presentation is running, it shows the current running order there, which makes it useful for rehearsals as well.

## Opening a presentation from another computer {#remote}

A computer with Cantara installed can follow or control as well. It draws the slides itself and therefore transfers only little data.

1. Enter the address of the presentation in the search field, for example `192.168.1.20:8420` or the link of a [Cantara server](handbook/server-use#share).
2. Cantara shows what is shared at this address: the presentation, the presenter console and the team view.
3. Click what you want. It opens in a window of its own, even next to a presentation of yours.

If a password is needed, Cantara asks for it. If the connection breaks, the last slide stays and Cantara reconnects by itself. On a phone and in the browser version, the web page of the presentation opens instead. On the local network, both computers need an up-to-date version.

## Views: the right content for each screen {#views}

A **view** links a place with an appearance. *Edit views…* opens this list:

{{< shot name="views" alt="Views dialog with Projection and Stream" >}}{{< /shot >}}

Two views are set up: *Projection* for the projector and *Stream* for the network. The main view sets the slide numbers and cannot be removed. For each view, you choose the screen or network address, the design and the song slide settings.

### Example: a stage monitor

1. Create a [design with a monitor view](handbook/designs#monitor), such as a speaker view with the time.
2. Click *Add view* and name it “Stage”.
3. If the monitor is connected to the computer, choose *A screen*. If it has its own browser, choose *The network* and enter an address such as `/stage`.
4. Assign the new design to it.

The address is then, for example, `http://192.168.1.20:8420/stage`.

### Example: whole verses on the phone

The projector shows two lines, but phones have room for more. Give the stream its own song slide settings with four lines. Cantara rounds to a multiple of the projected lines so that both stay in step.

## Including slides in a livestream

Programs such as OBS can use a web page as a source. Enter the address for watching there. With a view of its own, the stream gets a different design from the projector.
