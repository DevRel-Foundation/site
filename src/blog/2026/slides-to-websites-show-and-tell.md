---
title: "Your next talk can be a website 🎤 Call an API without leaving your slides"
excerpt: |
   Kate Astrid presented From Slides to Websites at our Community Touchpoint show-and-tell. Watch the session and see how DevRel professionals can run live demos, keep talks in Git, and work with a coding agent without losing their own voice.
author: "@anajsana, @KateAstrid"
date: "2026-12-14"
tags: ["community"]
image: "/images/blog/2026/slides-to-websites-show-and-tell.jpg"
---

At the November 25 Community Touchpoint, Kate Astrid presented **From Slides to Websites** as part of our [show-and-tell sessions](/blog/2026/10/community-touchpoints-show-and-tell).

<iframe width="560" height="315" src="https://www.youtube.com/embed/gBekeTU86FA" title="From Slides to Websites, with Kate Astrid" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## What the session covers

Kate builds her talks as websites instead of Keynote or PowerPoint files. The deck she presented was itself a website: each slide has its own address in the browser tab, and the whole talk runs in that one tab.

Kate shared three reasons to build a talk this way:

- **Motion you design yourself:** Instead of picking an animation from a menu, Kate designs the motion for each talk with HTML, CSS, and SVG. With motion, she decides what the audience knows and when, one step at a time.
- **Slides that run code:** A button on a slide can call an API, so a live demo happens inside the slide, without switching to a terminal or another window.
- **The whole talk lives in Git:** The slides and the script live together, so every rewrite has a readable diff. After the talk, Kate shares one link where people can click through every slide with the animations in place.

Her deck is a small React app, but any web stack works. Kate keeps everything she says in one Markdown file and every slide in one list.

In the session, Kate also walks through:

- **Spoken words, short slides:** Research by psychologist Richard Mayer shows that people learn more when they listen to an explanation than when they read the same words on screen. Kate keeps a short title and a picture on each slide, and says the rest out loud.
- **One beat, one slide:** Working memory holds only about three to five things at a time, as psychologist Nelson Cowan found. Each click shows one complete idea, and each idea gets its own notes, its own page in the PDF, and its own link.
- **A notes window for online talks:** When Kate presses N, her speaker notes open in a small window that floats above the video call. She can also edit a line while she rehearses, and the change saves straight into the script.
- **Rules and checks for the coding agent:** Every deck has a folder of short rules that the agent reads before it changes anything, including rules for Kate's voice. One command opens every slide, checks that the text fits, and flags anything that breaks those rules, so the agent fixes its own mistakes first.

## Takeaways for DevRel

The session sparked good questions on how this workflow can help DevRel professionals who give technical talks, run live demos, and create developer education content.

- **Demo without leaving your slides:** When you present an SDK or an API, the demo can live inside the slide, which removes one of the riskiest moments of a live demo.
- **Share a talk, not a file:** One link gives people every slide and animation long after the session, and it is easier to share than a PDF.
- **The agent types, you keep the story:** Kate decides what the talk says and how it sounds, and makes every final call. Written rules and an automatic check keep the agent on her voice and style.

You can try the same workflow with your own notes: give your coding agent Kate's [talk-md](https://github.com/KateAstrid/talk-md) repository. It uses the open AGENTS.md format, so different coding agents can follow it.

## What the community is working on

The call also included a few Foundation updates, including a call for input on the [proposed DevRel track at Open Source Summit 2027](https://github.com/DevRel-Foundation/governance/discussions/186): which practical topics would you like to see? You can share your ideas in the discussion and on [Discord](https://discord.gg/G7CSTKZcuT).

## Resources shared

- [Watch the session on YouTube](https://youtu.be/gBekeTU86FA)
- [talk-md: Kate's workflow for building talks with a coding agent](https://github.com/KateAstrid/talk-md)
- [Kate Astrid's website](https://kate-astrid.com)

## Join the next Community Touchpoint

Community Touchpoints are open calls, every other Wednesday at 13:00 UTC.

Upcoming show-and-tell sessions:

- **December 16:** Waldek Mastykarz and Garry Trinder, "AI agents are your new developer audience"
- **January 13:** Marcos Placona, "Write it down once: giving DevRel agents the context they keep asking for"

Find every session in the [community calendar](/calendar), and learn how to join on the [Community Touchpoints page](/community/touchpoints). You can watch past sessions on the [DevRel Foundation YouTube channel](https://www.youtube.com/@DevRelFoundation).

Do you have a workflow, a tool, or an experiment to share? Read the [submission guidelines](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/submission-guidelines.md) and [submit a session](/community/touchpoints/submit).
