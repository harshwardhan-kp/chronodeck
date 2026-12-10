# Chronodeck

An open-source, agent-native personal Kanban board and calendar, in one web app.

**Live demo:** https://chronodeck-phi.vercel.app

- **Kanban + calendar**: plan tasks on a board and see them on a calendar, side by side.
- **Agent-native**: built so AI agents can read and act on your board and schedule, with an MCP server and first-class agent support.
- **Bring your own API key**: use your own model provider key; no bundled AI subscription.
- **Fully web-based**: runs in the browser, with your data stored locally.

## Status

Early stage. What works today is the **calendar base**:

- App shell with sidebar (Calendar, Board placeholder, Settings placeholder)
- Day, Week and Month views, with today highlighted and a current-time line
- Pastel event blocks with a time range, title, "Confirmed" badge and a "..." menu (duplicate, delete)
- Category chips to filter events, and search
- A "+ New" dialog (or click an empty slot) to add events
- Sample events on first load, saved in `localStorage`

Not built yet: the Kanban board, spaces/folders/tags/collections, the agent panel, bring-your-own-key settings and the MCP server.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Other scripts: `npm run build`, `npm start`, `npm run lint`.

To reset to the sample data, clear the `chronodeck:events.v1` key in your browser's localStorage.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, lucide icons. Fonts: Instrument Serif for display headings, Inter for everything else.

## Project layout

```
src/
  app/                      Routes: /calendar, /board, /settings (/ redirects to /calendar)
  components/
    shell/                  App shell, sidebar, nav items, page header
    calendar/               Calendar view, time grid, month grid, event card,
                            now line, category chips, view toggle, new-event dialog
  hooks/                    useEvents (store subscription), useNow (clock)
  lib/
    storage/                StorageAdapter interface + localStorage implementation
    events/                 Event types, categories, sample data, store, filters
    calendar/               Date helpers and the overlap layout for the time grid
    actions/                createEvent, listEvents, deleteEvent
```

### How data flows

1. **Storage**: everything persists through the small `StorageAdapter` interface (`src/lib/storage`). Today that is `localStorage`; it can be swapped for IndexedDB or a sync backend without touching features.
2. **Store**: `src/lib/events/store.ts` keeps events in memory, writes through the adapter, notifies subscribers and syncs across tabs.
3. **Actions**: `src/lib/actions` is the one place that reads and changes events. Actions are typed, validated and async, and contain no UI code.
4. **UI**: components read events with `useEvents()` and change them only by calling actions.

### Where agents and MCP fit

The planned agent panel (bring your own key) and MCP server will expose the same actions as tools, so an agent can do anything the UI can, through the same validation. New features should add their own actions next to `events.ts` rather than writing to storage directly.

## Contributing

Contributions are welcome. Issues describing self-contained pieces of work will be posted soon. Until then, feel free to open a discussion or a pull request. Please run `npm run lint` and `npm run build` before opening a PR.

## License

MIT, see [LICENSE](LICENSE).
