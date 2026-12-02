import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/**
 * Оқушының жұмыс дәптерінің серверлік көшірмесі.
 * Негізгі сақтау орны — localStorage, бірақ мұғалім есептерді көре алуы үшін
 * оқушы «Сақтау» түймесін басқанда жазба серверге де жіберіледі.
 */
export const submissions = pgTable(
  "submissions",
  {
    id: serial("id").primaryKey(),
    studentName: text("student_name").notNull(),
    className: text("class_name").notNull(),
    workId: text("work_id").notNull(),
    workTitle: text("work_title").notNull(),
    kind: text("kind").notNull().default("lab"),
    answers: jsonb("answers").notNull().default({}),
    completed: boolean("completed").notNull().default(false),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("submissions_student_work_idx").on(
      table.studentName,
      table.className,
      table.workId,
    ),
    index("submissions_work_idx").on(table.workId),
  ],
);

/** Интерактивті тапсырмалардың нәтижелері (А/В/С деңгейлері). */
export const attempts = pgTable(
  "attempts",
  {
    id: serial("id").primaryKey(),
    studentName: text("student_name").notNull(),
    className: text("class_name").notNull(),
    workId: text("work_id").notNull(),
    scope: text("scope").notNull().default("task"),
    score: integer("score").notNull().default(0),
    maxScore: integer("max_score").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("attempts_student_idx").on(table.studentName, table.className)],
);

/** Мұғалім қосатын авторлық тапсырмалар. */
export const customTasks = pgTable("custom_tasks", {
  id: serial("id").primaryKey(),
  workId: text("work_id").notNull().default("all"),
  level: text("level").notNull().default("A"),
  prompt: text("prompt").notNull(),
  answer: text("answer").notNull().default(""),
  explanation: text("explanation").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SubmissionRow = typeof submissions.$inferSelect;
export type CustomTaskRow = typeof customTasks.$inferSelect;
export type AttemptRow = typeof attempts.$inferSelect;
