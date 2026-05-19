import { sqliteTable, text, integer, uniqueIndex } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const scrobbles = sqliteTable("scrobbles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  trackName: text("track_name").notNull(),
  artistName: text("artist_name").notNull(),
  albumName: text("album_name"),
  albumArt: text("album_art"),
  playedAt: integer("played_at", { mode: "timestamp" }).notNull(),
  lastfmUrl: text("lastfm_url"),
  createdAt: text("created_at").default(sql`(datetime('now'))`),
}, (table) => ({
  uniqueScrobble: uniqueIndex("unique_scrobble").on(table.artistName, table.trackName, table.playedAt),
}));

export const artists = sqliteTable("artists", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  imageUrl: text("image_url"),
  lastfmUrl: text("lastfm_url"),
  playcount: integer("playcount").default(0),
  updatedAt: text("updated_at").default(sql`(datetime('now'))`),
});

export const syncState = sqliteTable("sync_state", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").default(sql`(datetime('now'))`),
});

export type Scrobble = typeof scrobbles.$inferSelect;
export type NewScrobble = typeof scrobbles.$inferInsert;
export type Artist = typeof artists.$inferSelect;
export type SyncState = typeof syncState.$inferSelect;
