<a id="top"></a>

<p align="center">
  <a href="https://chronodeck-phi.vercel.app">
    <img src="docs/assets/banner.svg" alt="Chronodeck: your calendar and Kanban board, shaped by you and run by any agent you choose" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://chronodeck-phi.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/live_demo-chronodeck--phi.vercel.app-17171a?style=flat-square&logo=vercel&logoColor=white"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-26704f?style=flat-square"></a>
  <a href="#-contributing"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-4c3d9e?style=flat-square"></a>
  <a href="#-contributing"><img alt="First-timer friendly" src="https://img.shields.io/badge/first--timers-friendly-a83467?style=flat-square"></a>
  <a href="https://github.com/harshwardhan-kp/chronodeck/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/harshwardhan-kp/chronodeck?style=flat-square&color=a1561f&logo=github"></a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-2a609c?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-v4-0e7490?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Local-first" src="https://img.shields.io/badge/data-local--first-26704f?style=flat-square">
  <img alt="MCP ready" src="https://img.shields.io/badge/MCP-on_the_roadmap-4c3d9e?style=flat-square">
</p>

<p align="center">
  <a href="https://chronodeck-phi.vercel.app"><b>Try it live</b></a> ·
  <a href="#-a-look-inside">Screenshots</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-roadmap">Roadmap</a> ·
  <a href="#-contributing">Contribute</a>
</p>

<br>

## ✦ Why Chronodeck?

Most planners are built for everyone, so they fit no one quite right. And now that we all have AI agents, those agents still can't really *work* with our calendars and to-do lists.

**Chronodeck is a community project to build the planner we all wish existed:** a calendar and Kanban board in one calm place. It's personal to you, and you can configure it to work with **whatever agent you already use**. Claude, GPT, Gemini, a local model, or anything that speaks MCP. Bring your own key. Keep your own data. Change whatever you like.

Nobody can build that alone, so we're building it together, in the open, one well-scoped piece at a time.

> [!TIP]
> **Just looking?** The [live demo](https://chronodeck-phi.vercel.app) runs entirely in your browser. Nothing to sign up for, and your events never leave your device.

<br>

## 🗓️ What it feels like

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🌿 Calm by design</h3>
      Soft pastels, a serif you can breathe in, and nothing shouting for your attention. Planning your week should feel like opening a good notebook.
    </td>
    <td width="33%" valign="top">
      <h3>🤖 Bring your own agent</h3>
      Every change goes through one set of typed actions, so any agent can do anything you can, through the same checks. No lock-in to a single AI provider.
    </td>
    <td width="33%" valign="top">
      <h3>🔑 Yours, truly</h3>
      Your API key, your data, your setup. Everything is stored locally by default, behind a small storage interface you can swap out.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h3>🧩 Built to be extended</h3>
      Small modules with clear seams: storage, store, actions, UI. Each new feature is a self-contained piece someone can pick up.
    </td>
    <td width="33%" valign="top">
      <h3>📋 Calendar + Kanban</h3>
      See your time and your tasks together. The calendar is here today; the board is next.
    </td>
    <td width="33%" valign="top">
      <h3>🌍 Open by default</h3>
      MIT licensed, built in public, and made with contributors in mind, from the first commit.
    </td>
  </tr>
</table>

<br>

## 📸 A look inside

<p align="center">
  <img src="docs/screenshots/week.png" alt="Week view with pastel event blocks, today highlighted and a current-time line" width="100%">
  <br><sub><b>Week view</b>: today highlighted, a live current-time line, and events that sit side by side when they overlap.</sub>
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/month.png" alt="Month view">
      <p align="center"><sub><b>Month view</b>: the whole month at a glance</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/new-event.png" alt="New event dialog">
      <p align="center"><sub><b>New event</b>: title, time, category, colour, confirmed</sub></p>
    </td>
  </tr>
</table>

<details>
  <summary><b>More: filtering by category</b></summary>
  <br>
  <img src="docs/screenshots/filter.png" alt="Week view filtered to Meetings">
  <p align="center"><sub>Category chips filter the calendar in one click, with live counts.</sub></p>
</details>

<br>

## 🤖 Bring your own agent

Chronodeck is **agent-native**: the app and your agents share one set of typed, validated actions. Your agent doesn't scrape the UI. It calls the same `createEvent` the "+ New" button calls.

```text
you   ›  "Block two hours on Thursday afternoon for the MCP spec."

agent ›  createEvent({
           title: "Write MCP spec",
           start: "2026-12-10T15:00", end: "2026-12-10T17:00",
           category: "work", status: "confirmed"
         })

        ✓  added to your calendar, Thursday 3:00 – 5:00 PM
```

You'll be able to connect it to the agent you already use:

<p>
  <img alt="Claude" src="https://img.shields.io/badge/Claude-d97757?style=flat-square&logo=anthropic&logoColor=white">
  <img alt="OpenAI" src="https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white">
  <img alt="Gemini" src="https://img.shields.io/badge/Gemini-1a73e8?style=flat-square&logo=googlegemini&logoColor=white">
  <img alt="Ollama" src="https://img.shields.io/badge/Ollama-000000?style=flat-square&logo=ollama&logoColor=white">
  <img alt="Any MCP client" src="https://img.shields.io/badge/any_MCP_client-4c3d9e?style=flat-square">
</p>

> [!NOTE]
> **Where we are:** the action layer that agents will use is in place today. The in-app agent panel (bring your own key) and the MCP server are the next big pieces on the [roadmap](#-roadmap), and great places to jump in.

<br>

## 🏗️ How it's put together

```mermaid
flowchart LR
    UI["🖥️ Calendar UI"]:::ui --> A
    AG["🤖 Agent panel<br/><i>planned</i>"]:::plan -.-> A
    MCP["🔌 MCP server<br/><i>planned</i>"]:::plan -.-> A
    A["⚡ Actions<br/>createEvent · getEvent · listEvents · deleteEvent"]:::core --> S["🗃️ Event store"]:::core
    S --> SA["💾 StorageAdapter"]:::core
    SA --> LS[("localStorage")]:::store
    SA -.-> IDB[("IndexedDB / sync<br/><i>later</i>")]:::plan

    classDef ui fill:#e4f0fd,stroke:#2a609c,color:#2a609c
    classDef core fill:#efeafd,stroke:#4c3d9e,color:#4c3d9e
    classDef store fill:#e2f5ec,stroke:#26704f,color:#26704f
    classDef plan fill:#fdeedf,stroke:#a1561f,color:#a1561f,stroke-dasharray: 4 3
```

1. **Storage**: everything persists through a tiny `StorageAdapter` interface. Today that's `localStorage`; tomorrow it could be IndexedDB or a sync server, with no feature code changing.
2. **Store**: keeps events in memory, writes through the adapter, and keeps open tabs in sync.
3. **Actions**: the *only* way to read or change data. Typed, validated, async, and free of UI code, so agents and MCP tools can use them as-is.
4. **UI**: reads with `useEvents()`, and changes things only by calling actions.

<details>
  <summary><b>📁 Project layout</b></summary>

```
src/
├─ app/                  Routes: /calendar, /board, /settings  (/ → /calendar)
├─ components/
│  ├─ shell/             App shell, sidebar, nav items, page header
│  └─ calendar/          Calendar view, time grid, month grid, event card,
│                        now line, category chips, view toggle, new-event dialog
├─ hooks/                useEvents (store subscription), useNow (clock)
└─ lib/
   ├─ storage/           StorageAdapter interface + localStorage implementation
   ├─ events/            Event types, categories, sample data, store, filters
   ├─ calendar/          Date helpers + the overlap layout for the time grid
   └─ actions/           createEvent · getEvent · listEvents · deleteEvent
```

</details>

<br>

## 🚀 Quick start

You need **Node.js 20+**.

```bash
git clone https://github.com/harshwardhan-kp/chronodeck.git
cd chronodeck
npm install
npm run dev
```

Open **http://localhost:3000** and you'll land on this week, with a few sample events to play with.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Make a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint the project |

> [!TIP]
> Want the sample events back? Clear the `chronodeck:events.v1` key in your browser's localStorage and refresh.

**Host your own copy** in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fharshwardhan-kp%2Fchronodeck&project-name=chronodeck)

<br>

## 🧭 Roadmap

**Shipped: the calendar base**

- [x] App shell with sidebar, breadcrumb header and serif display type
- [x] Day, Week and Month views, with today highlighted and a live current-time line
- [x] Pastel event cards with a time range, a "Confirmed" badge and a `···` menu
- [x] Category chips, search, and a "+ New" dialog (or click any empty slot)
- [x] Typed event model, storage interface and an actions layer for agents

**Up next: where you come in** 👇

- [ ] 🔑 **Settings: bring your own API key**, stored only in your browser
- [ ] 🤖 **Agent panel**: chat with your calendar using your own key
- [ ] 🔌 **MCP server**: let any MCP-capable agent read and plan your week
- [ ] 📋 **Kanban board**: cards, columns, drag and drop, linked to the calendar
- [ ] 🗂️ **Spaces, folders, tags and collections**: separate work and personal, your way
- [ ] ✏️ Edit and drag events, recurring events, keyboard shortcuts
- [ ] 🌙 Dark mode, mobile layout, accessibility polish
- [ ] 💾 IndexedDB storage, import and export (`.ics`, JSON)

<br>

## 🤝 Contributing

**This project exists to be built together.** Whether it's your first open-source PR or your five-hundredth, there's a piece for you, and we'd love your help.

- 🐣 **New here?** Browse the [**good first issues**](https://github.com/harshwardhan-kp/chronodeck/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22+no%3Aassignee).
- 🎨 **Design-minded?** Polish, empty states, dark mode and motion all need a careful eye.
- 🧠 **Into agents?** The agent panel and MCP server are wide open.
- 🐛 **Found something off?** Open an issue. Small reports help a lot.

**How to claim an issue**

Comment **`/assign`** on any open, unassigned issue and it's yours, assigned automatically with no need to wait for a maintainer. Changed your mind? Comment **`/unassign`**. To keep things fair, you can hold up to 3 open issues at a time.

**How to send a change**

1. Fork the repo and create a branch: `git checkout -b feat/your-idea`
2. Make your change. Keep new data access inside `src/lib/actions`.
3. Run `npm run lint` and `npm run build`.
4. Open a pull request saying what changed and why, with `Closes #<issue>` in the description. Add a screenshot for anything visual.

> [!IMPORTANT]
> One rule keeps Chronodeck agent-native: **features change data through actions, never by writing to storage directly.** That way every feature is usable by agents for free.

<br>

## 💜 Contributors

<!-- CONTRIBUTORS:START -->
<p>
  <a href="https://github.com/harshwardhan-kp" title="harshwardhan-kp"><img src="https://avatars.githubusercontent.com/u/181504774?s=128&v=4" width="64" height="64" alt="harshwardhan-kp"></a>
  <a href="https://github.com/harshthite593-cell" title="harshthite593-cell"><img src="https://avatars.githubusercontent.com/u/253929822?s=128&v=4" width="64" height="64" alt="harshthite593-cell"></a>
  <a href="https://github.com/mohamedhekal" title="mohamedhekal"><img src="https://avatars.githubusercontent.com/u/21014387?s=128&v=4" width="64" height="64" alt="mohamedhekal"></a>
  <a href="https://github.com/Veerhooda" title="Veerhooda"><img src="https://avatars.githubusercontent.com/u/157895177?s=128&v=4" width="64" height="64" alt="Veerhooda"></a>
  <a href="https://github.com/tamnisan" title="tamnisan"><img src="https://avatars.githubusercontent.com/u/126195404?s=128&v=4" width="64" height="64" alt="tamnisan"></a>
  <a href="https://github.com/SajalRawat" title="SajalRawat"><img src="https://avatars.githubusercontent.com/u/71058080?s=128&v=4" width="64" height="64" alt="SajalRawat"></a>
  <a href="https://github.com/amarnotcool" title="amarnotcool"><img src="https://avatars.githubusercontent.com/u/248395074?s=128&v=4" width="64" height="64" alt="amarnotcool"></a>
</p>
<!-- CONTRIBUTORS:END -->

<sub>Your face could be here. Pick something from the <a href="#-roadmap">roadmap</a> and say hi. 👋</sub>

<br><br>

## ⭐ Star history

<a href="https://star-history.com/#harshwardhan-kp/chronodeck&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=harshwardhan-kp/chronodeck&type=Date&theme=dark">
    <img alt="Star history chart" src="https://api.star-history.com/svg?repos=harshwardhan-kp/chronodeck&type=Date" width="600">
  </picture>
</a>

<br><br>

## 📄 License

[MIT](LICENSE). Use it, fork it, make it yours.

<br>

<p align="center">
  <sub>Built in the open, one calm week at a time.</sub>
  <br>
  <sub>If Chronodeck sparks something for you, a ⭐ helps more people find it.</sub>
  <br><br>
  <a href="#top">↑ back to top</a>
</p>
