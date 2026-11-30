---
title: Card Panel Redesign
date: ''
description: ''
index: 2
tagline: Cleaning up the panel so media comes first
tools: 'Figma, React, Framer Motion'
---
![](Group%209%201.png "full")
## The Problem with the Current Card Panel
An advantage of masonry feeds is they show a lot of media at once, making them ideal for discovery platforms. However, each post is smaller than it would be on a single-item feed where the focused media takes up a majority of the screen.

To solve this, current discovery platforms like Pinterest redirect users to a new page upon click where the media becomes bigger and more information, like likes and comments, are shown. Although this solves the problem, a redirect is unpleasant because it can make you lose your place and take you out of your flow.

The Silk website has a better option. Clicking media opens it in a panel beside the feed, so you can see more details about it without leaving the feed.

However, using it I noticed 3 issues:
1. **The media barely gets bigger.** The side panel shows more info about the media, but across 10 examples I tested, the size of the media only increased by 3%. With tall images, the content in the panel was sometimes half the size of the content on the feed.
2. **The panel doesn't look like a panel.** Once it's open, nothing visually separates the panel from the feed. This can be disorienting, especially when the related images feed in the panel is side-by-side with the main feed.
3. **The core action buttons have no fixed positions.** The location of the interaction buttons and other media tabs are dependent on the size of the media, making them jump positions. This makes this section of the app look less polished than the rest of the site.
## My Redesign of the Card Panel
![Original (Top), Redesign (Bottom)](Group%205.png)
In my minimal redesign of the panel, I focused on giving each element its own space that signifies its purpose and doesn't change depending on the content.
1. **More room for the media.** Now the content information is closer to the bottom of the screen, no matter the content size. Content that is smaller is scaled up take more space. Across the same 10 examples I tested, now each of them increase to 2.56 times the area of their feed thumbnail.
2. **Panel indication with a border.** By adding a border around the panel content, the user is better able to distinguish between it and the main feed. This border also helps show that the panel is a separate entity, one that can be expanded and collapsed.
3. **Fixed actions.** The actions sit at the bottom of the panel and stay in the same place for every piece of media no matter the size.

I also made two smaller refinements:
1. **Grouping by spacing.** The panel has three groups: the media, its details and actions, and the related tabs. Each group is slightly separated, making the panel look less cluttered.
2. **Consistent tab previews.** A side effect of grouping by spacing is that the Related, Connections, and Threads tabs each show the top of their first row. This is prettier than the random cut off content that is dictated by the size of the media.
