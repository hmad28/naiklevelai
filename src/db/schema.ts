import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export const userRole = pgEnum("user_role", ["student", "instructor", "admin"]);
export const userStatus = pgEnum("user_status", ["active", "suspended"]);
export const courseStatus = pgEnum("course_status", ["draft", "published", "archived"]);
export const materialType = pgEnum("material_type", ["video", "pdf", "text", "link", "attachment"]);
export const enrollmentStatus = pgEnum("enrollment_status", [
  "pending_payment",
  "pending_verification",
  "active",
  "rejected",
  "expired",
  "cancelled",
  "needs_revision",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("student"),
  emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  status: userStatus("status").notNull().default("active"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const courses = pgTable(
  "courses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    outcome: text("outcome").notNull().default(""),
    thumbnailUrl: text("thumbnail_url"),
    price: integer("price").notNull(),
    quota: integer("quota").notNull(),
    status: courseStatus("status").notNull().default("draft"),
    instructorId: uuid("instructor_id").references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index("courses_slug_idx").on(table.slug),
    statusIdx: index("courses_status_idx").on(table.status),
  }),
);

export const modules = pgTable(
  "modules",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    order: integer("order").notNull(),
  },
  (table) => ({
    courseOrderIdx: index("modules_course_order_idx").on(table.courseId, table.order),
  }),
);

export const materials = pgTable(
  "materials",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    moduleId: uuid("module_id").notNull().references(() => modules.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    type: materialType("type").notNull(),
    contentUrl: text("content_url"),
    contentText: text("content_text"),
    isPreview: boolean("is_preview").notNull().default(false),
    order: integer("order").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    moduleOrderIdx: index("materials_module_order_idx").on(table.moduleId, table.order),
  }),
);

export const enrollments = pgTable(
  "enrollments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id),
    courseId: uuid("course_id").notNull().references(() => courses.id),
    status: enrollmentStatus("status").notNull().default("pending_payment"),
    amountExpected: integer("amount_expected").notNull(),
    paymentProofUrl: text("payment_proof_url"),
    paymentProofName: text("payment_proof_name"),
    rejectionReason: text("rejection_reason"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    verifiedBy: uuid("verified_by").references(() => users.id),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index("enrollments_user_idx").on(table.userId),
    courseIdx: index("enrollments_course_idx").on(table.courseId),
    statusIdx: index("enrollments_status_idx").on(table.status),
    uniqueActiveUserCourse: unique("enrollments_user_course_unique").on(table.userId, table.courseId),
  }),
);

export const progress = pgTable(
  "progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id),
    materialId: uuid("material_id").notNull().references(() => materials.id),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (table) => ({
    uniqueUserMaterial: unique("progress_user_material_unique").on(table.userId, table.materialId),
  }),
);

export const certificates = pgTable(
  "certificates",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id),
    courseId: uuid("course_id").notNull().references(() => courses.id),
    verificationCode: text("verification_code").notNull().unique(),
    issuedAt: timestamp("issued_at", { withTimezone: true }).notNull().defaultNow(),
    pdfUrl: text("pdf_url"),
  },
  (table) => ({
    codeIdx: index("certificates_code_idx").on(table.verificationCode),
  }),
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    actorId: uuid("actor_id").references(() => users.id),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: uuid("target_id"),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    targetIdx: index("audit_logs_target_idx").on(table.targetType, table.targetId),
    actionIdx: index("audit_logs_action_idx").on(table.action),
  }),
);

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
});
