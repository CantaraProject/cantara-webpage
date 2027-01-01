---
title: Examples from practice
linkTitle: Examples from practice
description: Home group, service with announcements in a loop, music team, bilingual church and preparation as a team.
weight: 55
part: 2
---

This chapter uses typical situations to show how the features of Cantara work together. Each example stands on its own. Change whatever is different in your church.

| Situation | What you need |
|---|---|
| [Spontaneous singing in a home group](#homegroup) | a laptop, and a television or the participants' phones |
| [A complete service](#service) | a computer and a projector |
| [Musicians play from the team view](#musicians) | also Wi-Fi and tablets |
| [A service in two languages](#bilingual) | songs in several languages |
| [Preparing as a team, showing in a second room](#team) | a Cantara server |

## Spontaneous singing in a home group {#homegroup}

*Eight people are sitting in the living room. Nobody has prepared any songs, everybody may ask for one. One of them plays the guitar.*

**Beforehand, only once:** Add a [song collection](handbook/repositories). It is stored on the laptop and is available without the internet, too. Choose a calm design, for a small television for example *Large print*.

**In the evening:**

1. Connect the television, add the first song and start the presentation.
2. When somebody asks for a song, click *Edit Selection* in the console. Meanwhile, the current song stays on the television.
3. Type a few words from the title or the text, or the number in the hymnal. <kbd>Enter</kbd> puts the match into the running order.
4. Click *Update Presentation* and return to the console. A click on the new song shows it.

{{< shot name="plain-search" alt="Searching for a song somebody asked for" >}}{{< /shot >}}

**For the guitar**, switch on *Text with chords* in the console. The laptop then shows the chords, the television only the text. If a song is too high, change its *Key* in the running order under *Specific*. The chords change along with it.

**Without a television** it works as well: switch on *For watching* and pass on the address. Everybody on the same Wi-Fi then reads along on their phones. This is described in [Other devices on the network](handbook/network).

## A complete service {#service}

*Before the beginning, announcements and an advertisement for the summer camp are shown. During the service, songs, a reading, spoken liturgy and the sermon alternate. Afterwards the announcements run again.*

{{< shot name="service" alt="Running order of a service, the automatic advance of the announcements is marked" >}}
1. The running order contains everything in the right order, with the announcements at the beginning and at the end.
2. The announcements advance by themselves and start over again and again.
{{< /shot >}}

| Part | Element | Setting |
|---|---|---|
| Before the service | presentation file with announcements and advertising | advances by itself, repeats |
| Welcome, prayers, creed | Markdown text | |
| Songs | songs | verses and key as needed |
| Bible reading | Bible passage | title “Reading”, verse numbers |
| Sermon | presentation file: PDF, PowerPoint or LibreOffice | design *Black without borders* |
| After the service | the same announcements once more | advances by itself, repeats |

### Announcements in a continuous loop {#loop}

1. Create the announcements in PowerPoint or LibreOffice, one slide for each. A PDF works, too.
2. Add the file to the running order as its first element.
3. In the *Specific* section, switch on *Advance automatically*. Enter 10, for example, under *Seconds per slide* and choose *Restart current chapter* under *After last slide*.
4. Click the file in the library a second time. It is then also at the end of the running order. Set the same there, because each element has its own settings.

Start the presentation half an hour before the beginning. The loop runs until you click the next element on the left of the console. After the blessing, click the announcements at the end in the same way.

### Liturgical texts with Markdown {#liturgy}

For spoken parts you need no presentation. Write them [as a Markdown text](handbook/running-order#markdown). Three hyphens begin a new slide, two spaces at the end of a line begin a new line:

```markdown
## The Creed

I believe in God,  
the Father almighty,  
creator of heaven and earth.

---

I believe in Jesus Christ,  
his only Son, our Lord …
```

Put texts that occur every week into your song folder as `.md` files. Then one click is enough.

### Reading and sermon {#sermon}

Add the reading as a [Bible passage](handbook/bible). Drag the sermon slides into the window as a file. Go through them once beforehand, because [not every effect](handbook/running-order#powerpoint) is reproduced. To give songs, reading and sermon a look of their own, set the [design by type of content](handbook/designs).

{{< shot name="service-console" alt="Presenter console with all parts of the service" >}}
1. On the left you see all parts of the service. This is how you jump from the loop to the next part.
{{< /shot >}}

Save the finished running order as [`.cantara.zip`](handbook/import-export#export). For the next Sunday, open it again and replace only songs, reading and sermon.

## Musicians play from the team view {#musicians}

*The projector shows the text of the song. The pianist needs notes, the guitarist chords, the singers want to see text or melody. Everybody has brought a tablet or phone.*

1. On the computer, open *Show and control on other devices* and switch on *For playing and singing along (team view)*. Set a password if guests use the Wi-Fi, too.
2. The musicians open the address shown there in their browser, for example `http://192.168.1.20:8420/teamview`, and save it as a bookmark.
3. Each of them chooses a display and a size. The device remembers both.

| Task | Suitable display |
|---|---|
| Piano, organ, melody instruments | *Notation*, *As sung* |
| Guitar, bass | *Text with chords*, narrow columns |
| Vocals | *Text* or *Notation*, *Compact* |
| Technicians, leaders | *Overview* |

{{< shot name="plain-chords" alt="Team view with chords above the text" >}}{{< /shot >}}

**During the service**, *Follow the presentation* stays switched on. The view then moves to the next song by itself and frames the current verse in red. If you want to look at the next song already, simply turn the page. This stops the synchronization on this device, and nothing changes on the projector. The switch takes you back to the current place.

**Verses and key** are taken from the running order. If you leave out verse 3 there or set a song a tone lower, all musicians see that.

**For the rehearsal**, start the presentation as on Sunday. On the computer itself, *Open the team view* shows the running order even without a running presentation.

> [!TIP]
> Switch off the automatic screen lock on the tablets and bring charging cables. Whoever is to advance the slides gets the address of the console instead of the team view.

## A service in two languages {#bilingual}

*Part of the church speaks English, another part German.*

- **Songs:** Create song slide settings that show [both languages one below the other](handbook/song-slides#bilingual).
- **Reading:** Tick two translations for the [Bible passage](handbook/bible#choose). Cantara matches the verses, even where they are numbered differently.
- **One language per device:** Both languages on the projector, but only one on the phones? Add a [view](handbook/network#views) for the network with the address `/english` and give it song slide settings with this language only.

## Preparing as a team, showing in a second room {#team}

*The music team chooses the songs, the sermon slides arrive on Saturday evening, and parents with small children should be able to follow in the next room.*

1. The music team puts the songs together and saves the running order [on the server](handbook/server-use), for example as “3rd Advent”.
2. The preacher opens it at home, adds the slides and the reading and replaces the saved version.
3. On Sunday, the technician opens the running order and shares the presentation through the server. It is then already [linked to the running order](handbook/server-use#order).
4. In the next room, somebody opens the same running order and clicks *Join*. No link has to be sent.

With the permissions you decide that all members may watch, the music team opens the team view, and only the technicians may control.
