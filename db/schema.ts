import {sqliteTable,integer,text,real} from 'drizzle-orm/sqlite-core';
export const places=sqliteTable('contributions',{
 id:integer('id').primaryKey({autoIncrement:true}),author:text('author').notNull(),uniquePoint:text('unique_point').notNull().unique(),
 place:text('place').notNull(),x:real('x').notNull(),y:real('y').notNull(),
 song:text('song').notNull(),artist:text('artist').notNull(),netease:integer('netease'),kind:text('kind').notNull(),
 note:text('note').notNull(),cue:integer('cue'),created:integer('created').notNull(),status:text('status').notNull().default('approved')
});
export const mapConnections=sqliteTable('map_connections',{
 owner:text('owner').primaryKey(),sealed:text('sealed').notNull()
});
