import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`robots_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );`)
  await db.run(sql`CREATE TABLE \`robots_settings_disallow_paths\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`path\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`robots_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(sql`CREATE INDEX \`robots_settings_disallow_paths_order_idx\` ON \`robots_settings_disallow_paths\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`robots_settings_disallow_paths_parent_id_idx\` ON \`robots_settings_disallow_paths\` (\`_parent_id\`);`)

  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_projects\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`slug\` text,
  	\`status\` text DEFAULT 'completed',
  	\`thumbnail_id\` integer,
  	\`back_label\` text,
  	\`hide_details_label\` text,
  	\`show_details_label\` text,
  	\`credits_label\` text,
  	\`fisa_label\` text,
  	\`close_label\` text,
  	\`more_photos_heading\` text,
  	\`more_photos_count\` numeric,
  	\`load_more_label\` text,
  	\`credits_line\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`canonical_url\` text,
  	\`robots_index\` integer DEFAULT true,
  	\`robots_follow\` integer DEFAULT true,
  	\`og_image_id\` integer,
  	\`include_in_sitemap\` integer DEFAULT true,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );`)
  await db.run(sql`INSERT INTO \`__new_projects\`(
    "id", "title", "slug", "status", "thumbnail_id", "back_label", "hide_details_label", "show_details_label",
    "credits_label", "fisa_label", "close_label", "more_photos_heading", "more_photos_count", "load_more_label",
    "credits_line", "seo_title", "seo_description", "canonical_url", "robots_index", "robots_follow", "og_image_id",
    "include_in_sitemap", "updated_at", "created_at", "_status"
  ) SELECT
    "id", "title", "slug", "status", "thumbnail_id", "back_label", "hide_details_label", "show_details_label",
    "credits_label", "fisa_label", "close_label", "more_photos_heading", "more_photos_count", "load_more_label",
    "credits_line", NULL, NULL, NULL, 1, 1, NULL, 1, "updated_at", "created_at", "_status"
  FROM \`projects\`;`)
  await db.run(sql`DROP TABLE \`projects\`;`)
  await db.run(sql`ALTER TABLE \`__new_projects\` RENAME TO \`projects\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`projects_slug_idx\` ON \`projects\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`projects_thumbnail_idx\` ON \`projects\` (\`thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`projects_og_image_idx\` ON \`projects\` (\`og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`projects_updated_at_idx\` ON \`projects\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`projects_created_at_idx\` ON \`projects\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`projects__status_idx\` ON \`projects\` (\`_status\`);`)

  await db.run(sql`CREATE TABLE \`__new__projects_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_slug\` text,
  	\`version_status\` text DEFAULT 'completed',
  	\`version_thumbnail_id\` integer,
  	\`version_back_label\` text,
  	\`version_hide_details_label\` text,
  	\`version_show_details_label\` text,
  	\`version_credits_label\` text,
  	\`version_fisa_label\` text,
  	\`version_close_label\` text,
  	\`version_more_photos_heading\` text,
  	\`version_more_photos_count\` numeric,
  	\`version_load_more_label\` text,
  	\`version_credits_line\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_canonical_url\` text,
  	\`version_robots_index\` integer DEFAULT true,
  	\`version_robots_follow\` integer DEFAULT true,
  	\`version_og_image_id\` integer,
  	\`version_include_in_sitemap\` integer DEFAULT true,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`projects\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_thumbnail_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );`)
  await db.run(sql`INSERT INTO \`__new__projects_v\`(
    "id", "parent_id", "version_title", "version_slug", "version_status", "version_thumbnail_id", "version_back_label",
    "version_hide_details_label", "version_show_details_label", "version_credits_label", "version_fisa_label",
    "version_close_label", "version_more_photos_heading", "version_more_photos_count", "version_load_more_label",
    "version_credits_line", "version_seo_title", "version_seo_description", "version_canonical_url",
    "version_robots_index", "version_robots_follow", "version_og_image_id", "version_include_in_sitemap",
    "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "latest", "autosave"
  ) SELECT
    "id", "parent_id", "version_title", "version_slug", "version_status", "version_thumbnail_id", "version_back_label",
    "version_hide_details_label", "version_show_details_label", "version_credits_label", "version_fisa_label",
    "version_close_label", "version_more_photos_heading", "version_more_photos_count", "version_load_more_label",
    "version_credits_line", NULL, NULL, NULL, 1, 1, NULL, 1,
    "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "latest", "autosave"
  FROM \`_projects_v\`;`)
  await db.run(sql`DROP TABLE \`_projects_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__projects_v\` RENAME TO \`_projects_v\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`_projects_v_parent_idx\` ON \`_projects_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version_slug_idx\` ON \`_projects_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version_thumbnail_idx\` ON \`_projects_v\` (\`version_thumbnail_id\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version_og_image_idx\` ON \`_projects_v\` (\`version_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version_updated_at_idx\` ON \`_projects_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version_created_at_idx\` ON \`_projects_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_version_version__status_idx\` ON \`_projects_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_created_at_idx\` ON \`_projects_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_updated_at_idx\` ON \`_projects_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_latest_idx\` ON \`_projects_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_projects_v_autosave_idx\` ON \`_projects_v\` (\`autosave\`);`)

  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`site_name\` text DEFAULT '' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`description\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`og_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)

  await db.run(sql`ALTER TABLE \`contact\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`contact\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`contact\` ADD \`canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`contact\` ADD \`robots_index\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`contact\` ADD \`robots_follow\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`contact\` ADD \`og_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`contact_og_image_idx\` ON \`contact\` (\`og_image_id\`);`)

  await db.run(sql`ALTER TABLE \`practice\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`practice\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`practice\` ADD \`canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`practice\` ADD \`robots_index\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`practice\` ADD \`robots_follow\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`practice\` ADD \`og_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`practice_og_image_idx\` ON \`practice\` (\`og_image_id\`);`)

  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`robots_index\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`robots_follow\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`projects_page\` ADD \`og_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`projects_page_og_image_idx\` ON \`projects_page\` (\`og_image_id\`);`)

  await db.run(sql`ALTER TABLE \`journal\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`journal\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`journal\` ADD \`canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`journal\` ADD \`robots_index\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`journal\` ADD \`robots_follow\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`journal\` ADD \`og_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`journal_og_image_idx\` ON \`journal\` (\`og_image_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`robots_settings_disallow_paths\`;`)
  await db.run(sql`DROP TABLE \`robots_settings\`;`)
}
