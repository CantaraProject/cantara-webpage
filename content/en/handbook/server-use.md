---
title: Using a Cantara server
linkTitle: Using a server
description: Use shared libraries, running orders and designs, and share presentations over the internet.
weight: 110
part: 4
---

A Cantara server is the shared home for a church's songs, designs and running orders. This chapter is for everyone who uses an existing server. The [next chapter](handbook/server-host) describes how to set one up.

Do you need a server? For one person with one computer, a folder is enough. A server pays off when several people work on the same collection, when running orders are prepared together, or when someone outside the building is to watch.

## Logging in with the browser

Open the server's address. If you have been invited, create your account through the link you were sent. Once you have logged in, you can use Cantara in the browser with the libraries that have been shared with you.

If you have forgotten your password, request a link for a new one on the login page. If the server sends no e-mails, the person who runs it creates such a link for you.

## Connecting the installed program {#login}

1. Open *Settings → Network* and there *Cantara server*.
2. Click *Log in* and enter the address, for example `songs.example.org`.
3. Your browser opens the login page. Log in there and return to Cantara.
4. Select the libraries you want to use.

On a device without a usable browser, choose *Log in with a code*. Cantara then shows a code that you enter on another device.

A library from the server behaves like any other [repository](handbook/repositories). It is stored on your device and remains available when the internet fails. For large libraries, you can switch off *Keep pictures, PDFs and videos available offline* to save space.

> [!TIP]
> If you have switched this off, put together the running order while you have an internet connection. Cantara downloads the files as soon as they are added to it.

## Editing songs together

If you may write to a library, you edit its songs like [your own](handbook/songs). Each time you save, a new version is created on the server. Without a connection, Cantara keeps the change and sends it later.

- **Versions** shows earlier versions. *Restore* makes one of them the current one again for everyone.
- **Conflicts** arise when someone else has changed the same song in the meantime. You keep your version, take the one on the server, or compare the two line by line.
- **Upload** brings a song from your folder into a library on the server.

## Preparing running orders together

Once you are logged in, the *Server* button appears in the selection window. There you save the current running order under a name such as “Third Sunday of Advent” and open those of others. The list can be searched by name, date and person. *Replace with this one* overwrites a saved running order with the current one.

If Cantara reports missing elements when opening one, the library they come from is probably not connected on your device.

## Your church's designs

Under *Designs and song slide settings* in the server settings, *Take over* fetches what your church has provided. You can also make your own available there. The background picture and fonts are included.

## Sharing a presentation through the server {#share}

Unlike on the [local network](handbook/network), viewers can be anywhere.

1. In the selection window, open *Show and control on other devices*.
2. Under *Cantara server*, turn on the switch *For watching and controlling*.
3. Pass on the link. There is one for watching and one for controlling.

Anyone with the link for watching sees the presentation without an account and can also open the team view. Controlling requires a login unless you switch on *Control without logging in*. When the presentation ends, the link becomes invalid.

### Linking the presentation to its running order {#order}

If the running order is saved on the server, the shared presentation can be assigned to it. Members of your church then no longer need a link.

{{< shot name="server-share" alt="Sharing through the server with running order and permissions" >}}
1. *Belongs to the running order* names the running order. If you opened it from the server or saved it there, it is already selected.
2. Under *Permissions for members* you decide who may do what. The defaults come from your church.
{{< /shot >}}

| Permission | Allows |
|---|---|
| *No access* | nothing, but the running order shows that it is being presented |
| *Watch* | following the presentation |
| *Watch and team view* | also notes, texts and slides in the team view |
| *Control* | also the presenter console |

A permission applies to all members, to a group or to individual people. If several apply, the most far-reaching one counts. Whoever shares the presentation may always control it, and so may the administrators.

### Joining a running presentation {#join}

{{< shot name="server-join" alt="List of running orders on the server, one of them is being presented" >}}
1. Behind *Server*, you see for each running order whether it is being presented, and by whom.
2. *Join*, *Control* or *Team view* opens what has been shared with you.
{{< /shot >}}

The same buttons appear above the running order once you have opened it. If the presentation starts later, they show up by themselves after a short time.

## Logging out

*Log out* removes this server's libraries from your repositories and deletes their stored files from the device. Everything on the server is kept. Wait until any pending changes have been sent.
