---
title: "Community Digest: December 2026"
excerpt: |
   Three show-and-tell sessions, a new DevRel track at Open Source Summit 2027 that is now accepting submissions, new submission guidelines, the people who made this month happen, upcoming sessions, DevRel jobs, and the reads our community is talking about.
author: "@devrel-foundation"
date: "2026-12-18"
tags: ["newsletter", "community"]
image: "/images/blog/2026/community-digest-december-2026.jpg"
---

<script>
  import { CtaButton } from '$lib/components/ui/primitives';
  import TouchpointHosts from '$lib/components/page/touchpoints/TouchpointHosts.svelte';
</script>

Hello, DevRel community 👋

Welcome to the December issue of the DevRel Foundation Community Digest. Once a month, we collect what happened in our open calls, GitHub discussions, and repositories, so you can catch up in five minutes and find a place to jump in.

This month, community members led much of the work at DRF. They shaped a new DevRel track for Open Source Summit 2027 in a public discussion, reviewed new Touchpoint submissions, and wrote the guidelines that new speakers now follow.

**In this issue**

1. Touchpoint highlights
2. The DevRel track at Open Source Summit 2027
3. Ideas in progress
4. Upcoming sessions
5. Contributor spotlight
6. DevRel jobs
7. Worth reading

## Touchpoint highlights

Thank you to Manik and Ana Jimenez Santamaria, who moderated our Touchpoints this month and kept the conversation going after each show-and-tell.

**November 25: From Slides to Websites.** Kate Astrid builds her talks as websites instead of slide files. A button on a slide can call an API, so the live demo happens inside the talk, and the slides and the script live together in Git. She also showed how written rules and an automatic check keep a coding agent on her own voice. [Read the recap](/blog/2026/slides-to-websites-show-and-tell) and try her [talk-md](https://github.com/KateAstrid/talk-md) workflow.

<iframe width="560" height="315" src="https://www.youtube.com/embed/gBekeTU86FA" title="From Slides to Websites, with Kate Astrid" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**December 9: OpenTechEvents Specification.** Raul Jimenez Ortega, Esri, presented a specification that Community Builders, a network of more than 90 community leaders in Spain, is designing. The idea: describe an event once, in one format, and let tools publish it to every directory and turn it into RSS or iCalendar. For DevRel teams, shared event data makes it easier to plan which conferences to attend and to support engineers who want to speak.

Raul also proposed that parts of the specification could become part of DRF. We are discussing this as an open topic: see [Ideas in progress](#ideas-in-progress).

[Session details](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/sessions/2026-12-09-opentechevents-specification.md) and [opentechevents.org](https://opentechevents.org/).

**December 16: Measure, don't guess: Agent Experience in DevRel.** Waldek Mastykarz and Garry Trinder, Microsoft, opened with a quick poll: almost everyone in the call had shipped a skill or an MCP server, but few could show that it helps. Building these things is easy now. Knowing whether they improve what agents do with your product is the hard part. To answer it, they shared the methodology they use to run evaluations, or evals, and showed how DevRel teams can apply it to their own products. [Session details](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/sessions/2026-12-16-ai-agents-are-your-new-developer-audience.md).

<iframe width="560" height="315" src="https://www.youtube.com/embed/zQ1Sl9VB6NQ" title="Measure, don't guess: Agent Experience in DevRel, with Waldek Mastykarz and Garry Trinder" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

What came out of the session:

- **Start with a baseline.** Before you add anything, see what the agent does on its own. When they asked a coding agent to build with SharePoint Framework, it used a version from 2020, six years out of date.
- **Building isn't the mistake, not measuring is.** A docs MCP server gave them no improvement: the agent had already decided what to do from its training data and never called the tools.
- **An evaluation is simpler than it sounds.** You need a real developer task and prompt, the agent setup (harness, model, extensions, even the operating system), and checks for what good looks like. DevRel teams already know all three. And always build and run the code the agent writes.
- **Track score and cost together.** In one test, they went from 74% of checks passed for 49 cents to every check passed for about 2 cents.
- **Fixing docs can beat adding a skill.** A docs fix helps every agent at once, while a skill is one more thing developers have to find, install, and keep up to date.
- **Bring facts, not hunches.** "Four out of five runs did this" makes a stronger case to a product team than an opinion.

Their invitation: read the [AX Practitioner Playbook](https://developer.microsoft.com/blog/introducing-the-agent-experience-ax-practitioner-playbook/) and run your first evaluation. Pick an agent, a model, and a task, and observe what happens.

### New: Touchpoint submission guidelines

Do you want to present at a Touchpoint, but don't know what makes a good session? Jona Azizaj wrote the [submission guidelines](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/submission-guidelines.md) ([pull request](https://github.com/DevRel-Foundation/governance/pull/192)). Good sessions are relevant to DevRel, practical, and based on your own experience. Things that did not work are just as welcome as success stories, and recording is optional, so you can share work in progress.

Thank you also to everyone who has hosted our calls. You can now find them on the [Touchpoints page](/community/touchpoints).

<TouchpointHosts />

The Touchpoint Review Team also reviewed new submissions from the form. [All reviews are public on GitHub](https://github.com/DevRel-Foundation/governance/issues?q=label%3Agitvote).

> Do you have a workflow, a tool, or an experiment to share? Sessions run from 5 to 30 minutes, and work in progress is welcome.

<div style="display:flex;margin:1.5rem 0;"><CtaButton href="/community/touchpoints/submit">Submit a session</CtaButton></div>

## The DevRel track at Open Source Summit 2027

A group of community members shaped a new DevRel track at Open Source Summit North America 2027, which is now [accepting submissions](https://events.linuxfoundation.org/open-source-summit-north-america/program/cfp/). Thank you to everyone who commented in the [discussion](https://github.com/DevRel-Foundation/governance/discussions/186). The track will also be part of Open Source Summit Europe and Japan in 2027, with the same description.

The track is for DevRel practitioners, developer educators, community builders, and maintainers. Speakers from any region are welcome, whether they work at a company or a foundation, or volunteer on a project. The suggested topics:

- **Evolving DevRel skills:** what to learn as AI changes developer workflows, including how to check AI-made demos, docs, and answers
- **Demonstrating DevRel's value:** measuring impact when agents mediate the developer journey, including how AI assistants find, describe, and recommend your project
- **Adapting DevRel programs:** smaller teams and budgets, and DevRel for community-led and foundation projects
- **Creativity in DevRel:** memorable talks, demos, and workshops, and turning one talk into docs, posts, and interactive pages
- **Education in DevRel:** demos, tutorials, quickstarts, and localized docs that work for developers and their agents
- **Developer community in the AI era:** meetups, livestreams, accessible and inclusive community spaces, and programs on regional platforms and in local languages
- **Open source contribution in the AI era:** accessible contributor onboarding and support for maintainers
- **Regional perspectives:** how DevRel works in different regions

Contributors to the discussion will join the program committees. Do you have a story from your DevRel work to share? Submit your talk!

<div style="display:flex;margin:1.5rem 0;"><CtaButton href="https://events.linuxfoundation.org/open-source-summit-north-america/program/cfp/">Submit to the CFP</CtaButton></div>

## Ideas in progress

**A framework for project donations.** Roberto Reyes [compared how four organizations accept new projects](https://github.com/DevRel-Foundation/governance/discussions/174#discussioncomment-20367844): LF Networking, Apache, Eclipse, and OSGeo. Together with last month's [OSPO-based skeleton](https://github.com/DevRel-Foundation/governance/discussions/174#discussioncomment-19542265), this gives DRF a base to draft a lightweight process. [Follow the discussion](https://github.com/DevRel-Foundation/governance/discussions/174).

**OpenTechEvents and DRF.** At the December 9 Touchpoint, Raul Jimenez Ortega proposed that parts of the [OpenTechEvents specification](https://opentechevents.org/) could become part of DRF. A shared way to describe events would help DevRel teams, event organizers, and communities publish an event once and reach every directory. Which parts fit DRF, and how would the community maintain them? Share your ideas on [Discord](https://discord.gg/G7CSTKZcuT).

**A policy for AI-assisted contributions.** How should DRF repositories handle contributions made with AI tools? A [new issue](https://github.com/DevRel-Foundation/governance/issues/188) starts the conversation on acceptable use, content quality, licensing, and human review, with the Fedora policy and the Linux Foundation guidance as starting points. Share your thoughts in the issue.

**The 2027 DRF Unconference.** Topic proposals and votes are still open. Anyone can propose a topic, but only if they can commit to work on it. [See how the unconference works](https://github.com/DevRel-Foundation/governance/discussions/173) and [vote on topics](https://github.com/DevRel-Foundation/governance/discussions/categories/2027-drf-unconference).

## Upcoming sessions

Community Touchpoints are open calls at 13:00 UTC, and they continue in 2027. Find every session in your time zone in the [community calendar](/calendar).

- **January 13, 2027:** Marcos Placona, DevRel Bridge, "Write it down once: giving DevRel agents the context they keep asking for". How to record your developer audience and funnel once, in a Markdown file in your repo, so every agent doing DevRel work starts from the same facts. Poncho Sandoval will moderate the call. [Session details](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/sessions/2027-01-13-write-it-down-once-giving-devrel-agents-the-context-they-keep-asking-for.md)

Coming in 2027, with dates to be confirmed: the three sessions that passed review this month, on blogging workflows, preparing conference talks, and keeping docs in step with the product.

## Contributor spotlight

DRF runs on volunteers. Thank you to everyone who gave their time this month. Each name links to the public record of the work.

- **Kate Astrid** ([@KateAstrid](https://github.com/KateAstrid)). Presented [From Slides to Websites](https://youtu.be/gBekeTU86FA), co-wrote the [session recap](/blog/2026/slides-to-websites-show-and-tell), and [proposed talks, trust in AI-made content, and events](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-20055649) for the DevRel track.
- **Raul Jimenez Ortega** ([@hhkaos](https://github.com/hhkaos)), Esri. Presented the [OpenTechEvents Specification](https://github.com/DevRel-Foundation/governance/blob/main/touchpoints/sessions/2026-12-09-opentechevents-specification.md), and proposed that parts of it could become part of DRF.
- **Waldek Mastykarz and Garry Trinder**, Microsoft. Presented [Measure, don't guess: Agent Experience in DevRel](https://youtu.be/zQ1Sl9VB6NQ).
- **Manik** and **Ana Jimenez Santamaria** ([@anajsana](https://github.com/anajsana)). Moderated our Touchpoints this month. See all our hosts on the [Touchpoints page](/community/touchpoints).
- **Jona Azizaj** ([@jonatoni](https://github.com/jonatoni)). Wrote the [Touchpoint submission guidelines](https://github.com/DevRel-Foundation/governance/pull/192), and [proposed accessibility and inclusive developer experiences](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-20121423) for the DevRel track.
- **Ponchotitlán** ([@ponchotitlan](https://github.com/ponchotitlan)). [Proposed the structure](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-19930641) that became the final DevRel track, and offered to help review CFP submissions.
- **Marcos Placona** ([@mplacona](https://github.com/mplacona)), DevRel Bridge. [Added developer activation and AI assistant recommendations](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-20050985) to the track topics, and presents in January.
- **Richard** ([@richardlinq](https://github.com/richardlinq)). [Brought an Asia-Pacific view](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-20111954) to the track, with regional platforms and community-led DevRel, and will join the program committee for the Japan edition.
- **[@Aaituov](https://github.com/Aaituov)**. [Proposed a topic on delivering value with smaller DevRel budgets](https://github.com/DevRel-Foundation/governance/discussions/186#discussioncomment-20048294).
- **Roberto Reyes** ([@Axolodev](https://github.com/Axolodev)). [Researched how four organizations accept project donations](https://github.com/DevRel-Foundation/governance/discussions/174#discussioncomment-20367844).
- **The Touchpoint Review Team:** Roberto Reyes ([@Axolodev](https://github.com/Axolodev)), Jona Azizaj ([@jonatoni](https://github.com/jonatoni)), Ari Waller ([@andwaller](https://github.com/andwaller)), and [@afterthesegfault](https://github.com/afterthesegfault). They reviewed and voted on [four](https://github.com/DevRel-Foundation/governance/issues/189) [new](https://github.com/DevRel-Foundation/governance/issues/190) [submissions](https://github.com/DevRel-Foundation/governance/issues/191), and followed up on the [first one](https://github.com/DevRel-Foundation/governance/issues/184) until the DevRel angle was clear.

> Did we miss someone? Moderating a call, presenting, reviewing, or opening a pull request all count. [Open an issue in the website repository](https://github.com/DevRel-Foundation/site/issues/new) with a link to the work, and we will include it in the next issue.

## DevRel jobs

Open DevRel roles we found this month. Each link goes to the company's own careers page.

**Remote**

- [Developer Advocate](https://serpapi.com/careers), SerpApi, remote worldwide, with 13 open roles by spoken or programming language: [Spanish](https://serpapi.com/careers/spanish-developer-advocate), [Portuguese](https://serpapi.com/careers/portuguese-developer-advocate), [French](https://serpapi.com/careers/french-developer-advocate), [German](https://serpapi.com/careers/german-developer-advocate), [Arabic](https://serpapi.com/careers/arabic-developer-advocate), [Hindi](https://serpapi.com/careers/hindi-developer-advocate), [Indonesian](https://serpapi.com/careers/indonesian-developer-advocate), [Japanese](https://serpapi.com/careers/japanese-developer-advocate), [Korean](https://serpapi.com/careers/korean-developer-advocate), and JavaScript, Go, Rust, and .NET
- [Manager II, Developer Advocacy](https://job-boards.greenhouse.io/datadog/jobs/8282140), Datadog, remote
- [Staff Developer Relations Engineer](https://job-boards.greenhouse.io/chainguard/jobs/4730616006), Chainguard, remote
- [Developer Advocate](https://jobs.ashbyhq.com/keycard-labs/75c6e527-c532-4a42-a2e2-317cf7831a7b), Keycard, remote in the United States or Canada

**Americas**

- [Developer Relations Manager, Trading API](https://job-boards.greenhouse.io/alpaca/jobs/6293312004), Alpaca, remote in the Americas
- [Senior Developer Advocate](https://jobs.ashbyhq.com/1password/358d98c0-76dd-49c8-8990-1d1ed74b8bb4), 1Password, San Francisco
- [Senior Developer Advocate, OpenTelemetry](https://careers.datadoghq.com/detail/8418089/?gh_jid=8418089), Datadog, remote in California, Massachusetts, New York, or Washington
- [Senior Developer Advocate, Gaming Advertising](https://job-boards.greenhouse.io/discord/jobs/8953922002), Discord, San Francisco Bay Area
- [Community Engineer, AI and Developer Experience](https://boards.greenhouse.io/cloudflare/jobs/8406907?gh_jid=8406907), Cloudflare, Austin or San Francisco (hybrid)
- [Developer Advocate, Payload](https://job-boards.greenhouse.io/figma/jobs/6231582004?gh_jid=6231582004), Figma, New York, San Francisco, or remote in the United States
- [Head of Developer Relations](https://cerebras.ai/open-positions), Cerebras, Sunnyvale

**Europe**

- [Developer Relations Engineer](https://jobs.ashbyhq.com/e2b/aad3ec86-cceb-4b0d-96ac-3333218d3186), E2B, remote in the EU
- [Developer Advocate, Network APIs](https://jobs.lever.co/adunaglobal/c98171e6-5f66-4fff-b7ed-0d259dec7c5b), Aduna, remote in Poland
- [Developer Relations Manager](https://job-boards.eu.greenhouse.io/ably30/jobs/4902686101), Ably, London (remote)
- [Developer Relations Engineer](https://jobs.ashbyhq.com/prior-labs/6fe950ce-b927-4a8a-a670-62084b5380ba), Prior Labs, New York, Berlin, or London

**Asia Pacific**

- [Staff Developer Advocate, Asia Pacific and Japan Lead](https://careers.datadoghq.com/detail/8081537/), Datadog, Singapore
- [Developer Advocate](https://jobs.ashbyhq.com/ElevenLabs/969bbf7d-037c-4965-812e-442105ce58c1), ElevenLabs, remote worldwide, or from the Bangalore or Tokyo offices
- Developer Advocate in [Hindi](https://serpapi.com/careers/hindi-developer-advocate), [Indonesian](https://serpapi.com/careers/indonesian-developer-advocate), [Japanese](https://serpapi.com/careers/japanese-developer-advocate), or [Korean](https://serpapi.com/careers/korean-developer-advocate), SerpApi, remote

Hiring for a DevRel role? Share it with the community in the #jobs channel on [Discord](https://discord.gg/G7CSTKZcuT).

## Worth reading

Articles from outside the Foundation about DevRel practice, agents, and developers.

- **[What is Agent Experience (AX)?](https://developer.microsoft.com/blog/what-is-agent-experience-ax/)** (Waldek Mastykarz, Microsoft, October 6). The background to our December 16 session on measuring Agent Experience: AX asks whether an agent finds and chooses your technology, and whether it then uses it correctly. Best practices stay hypotheses until you measure them.
- **[Do inconsistent docs hurt AI coding agents?](https://developer.microsoft.com/blog/do-inconsistent-docs-hurt-ai-coding-agents/)** (Waldek Mastykarz, Microsoft, November 25). An experiment with about 140 agent tasks: when an old page contradicts a new one, agents often notice the conflict but still follow the outdated page first, and spend more tokens to recover. A strong case for the [Keeping the docs up to date](https://github.com/DevRel-Foundation/governance/issues/191) session coming in 2027.
- **[State of Docs: Agents are your top readers](https://buildwithfern.com/post/state-of-docs)** (Fern, November 10). Agents made 60.6% of requests to Fern-hosted docs in September, and most of them ask for Markdown, not HTML. The data comes from Fern's own platform.
- **[AI contribution policies in 120 popular open source repos](https://agentfriendlycode.com/report/ai-contribution-policy)** (Agent Friendly Code, November 16). Of 388 popular repositories, 120 have a written AI policy. Most restrict or ask for disclosure, and only a few ban AI. Useful input for our [AI-assisted contributions issue](https://github.com/DevRel-Foundation/governance/issues/188).
- **[Ban, Restrict, or Permit? How AI Contribution Policies Shape Open-Source Workflows and Contributor Engagement](https://arxiv.org/abs/2612.25469)** (Liu, Ruchti, and Brown, December 15). A study of 102 repositories that adopted an AI policy: in the short term, the policy did not change how much work came in, whether it banned or allowed AI. First-time contributors rose for about four weeks, then went back to normal.
- **[DEVREL.md](https://devrel.md/)** (Marcos Placona, DevRel Bridge). An open Markdown format that tells people and agents who your developers are, what their first success looks like, and where they get stuck. Good preparation for the January 13 Touchpoint.

See you in 2027! 🎉
