/**
 * One past event as scraped from the Luma API by `pnpm scrape:luma`. Keyed by
 * Luma event id in `luma-events.generated.ts`. Only machine-owned fields live
 * here; pitch, speakers, recap links and the like are added by hand in
 * `luma-event-extras.ts`. Older curated entries in `events.ts` win over this
 * data entirely when both describe the same event.
 */
export interface LumaEvent {
  title: string;
  start_at: string;
  end_at: string;
  timezone: string;
  /** Event URL as the API reports it, `https://luma.com/<slug>`. */
  url: string;
  /** Site-absolute path of the downloaded cover under `public/`, or null if the event had none. */
  cover: string | null;
  /** Venue line as Luma shows it, or null for online events and events with no address. */
  location: string | null;
  /** Whether the event happens online. The meeting link itself is never stored. */
  online: boolean;
}
