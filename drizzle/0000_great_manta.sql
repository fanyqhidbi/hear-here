CREATE TABLE `contributions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`author` text NOT NULL,
	`unique_point` text NOT NULL,
	`place` text NOT NULL,
	`x` real NOT NULL,
	`y` real NOT NULL,
	`song` text NOT NULL,
	`artist` text NOT NULL,
	`netease` integer,
	`kind` text NOT NULL,
	`note` text NOT NULL,
	`cue` integer,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `contributions_unique_point_unique` ON `contributions` (`unique_point`);