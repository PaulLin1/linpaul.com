---
title: Webs Redesign
date: ''
description: ''
index: 3
tagline: Giving webs their own identity
tools: 'Figma, React'
---
![](1512w%20default%201.png "full")
## The Problem with the Web Thumbnail and Page
Every type of media in a feed (images, text, links) is a little different, but webs stand apart because they're the only item that doesn't open in a media panel. Clicking a web takes you to a whole new feed. However, web thumbnails are styled almost the exact same as everything else, so nothing signals that clicking one will do something different.

Once you're on a web's page, it still doesn't feel distinct. Webs are one of Silk's core features, but the page looks like a regular feed with some extra information on top. User profiles have their own layout, so you can tell right away you're on a profile page. Webs have nothing like that.

Using webs, I noticed four issues:
1. **Webs don't stand out in the feed.** A web shows three thumbnail images and a title, but next to videos and links it's easy to miss that it's a collection and not a single piece.
2. **The web page has no styling of its own.** The profile header uses shapes, color, and font size to give the page a clear identity. The web page shows similar information, but without any of that styling.
3. **Controls are in different places than on a profile.** Webs and profiles show the same kinds of things (info, Follow, Threads, a feed), but arrange them differently. Threads are top right on a web and bottom right on a profile, so you have to find them again each time you switch.
4. **It's unclear why webs have both Connect and Follow.** On media you can only Connect, and on a profile you can only Follow. Webs are the only place with both, without explaining when to use one or the other.
## My Redesign of the Web Thumbnail Page
> [!carousel]
> ![Original (Top), Redesign (Bottom)](Group%205%202.png)
> ![Original (Top), Redesign (Bottom)](Group%201.png)
> ![Original (Top), Redesign (Bottom)](Group%202%202.png)
In my redesign I gave webs a look of their own, using styles Silk already uses.

1. **Webs look like collections in the feed.** Webs are now the only element in a feed that have light grey background around it. This packages the 3 thumbnail images better. Additionally, there is a text box saying 'Web' on the bottom right.
2. **A web header with its own identity.** Borrowing from the profile header, the web page now leads with containers for the user (or sometimes collaborators) and their profile picture, media, and connections. This makes the left section fuller and unique. Additionally, the text saying 'Web' is carried over to the header.
3. **The same layout as profiles.** Follow, Connect, Threads, and More are in the same positions on webs and profiles so users can easily find them.
4. **Connect and Follow are swapped.** Honestly this is just my preference. The wording of connect and follow makes sense, but it is still weird that media can only be connected, users can be followed, and webs can be both. Like the functionality makes sense but I don't know the clearest way to style. So intuitively, I made connect the main button because I feel like that's the one I would be using the most.

I also made one smaller fix:

5. **Feed settings moved to settings.** Display preferences now live with the other settings instead of taking up space in the header.
