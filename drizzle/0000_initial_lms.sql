CREATE TYPE "user_role" AS ENUM ('student', 'instructor', 'admin');
CREATE TYPE "user_status" AS ENUM ('active', 'suspended');
CREATE TYPE "course_status" AS ENUM ('draft', 'published', 'archived');
CREATE TYPE "material_type" AS ENUM ('video', 'pdf', 'text', 'link', 'attachment');
CREATE TYPE "enrollment_status" AS ENUM ('pending_payment', 'pending_verification', 'active', 'rejected', 'expired', 'cancelled', 'needs_revision');

CREATE TABLE "users" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL UNIQUE,
  "password_hash" text NOT NULL,
  "role" "user_role" DEFAULT 'student' NOT NULL,
  "email_verified_at" timestamp with time zone,
  "phone" text,
  "avatar_url" text,
  "status" "user_status" DEFAULT 'active' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "courses" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "slug" text NOT NULL UNIQUE,
  "description" text NOT NULL,
  "outcome" text DEFAULT '' NOT NULL,
  "thumbnail_url" text,
  "price" integer NOT NULL,
  "quota" integer NOT NULL,
  "status" "course_status" DEFAULT 'draft' NOT NULL,
  "instructor_id" uuid REFERENCES "users"("id"),
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "modules" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "course_id" uuid NOT NULL REFERENCES "courses"("id") ON DELETE cascade,
  "title" text NOT NULL,
  "order" integer NOT NULL
);

CREATE TABLE "materials" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "module_id" uuid NOT NULL REFERENCES "modules"("id") ON DELETE cascade,
  "title" text NOT NULL,
  "type" "material_type" NOT NULL,
  "content_url" text,
  "content_text" text,
  "is_preview" boolean DEFAULT false NOT NULL,
  "order" integer NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "enrollments" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL REFERENCES "users"("id"),
  "course_id" uuid NOT NULL REFERENCES "courses"("id"),
  "status" "enrollment_status" DEFAULT 'pending_payment' NOT NULL,
  "amount_expected" integer NOT NULL,
  "payment_proof_url" text,
  "payment_proof_name" text,
  "rejection_reason" text,
  "expires_at" timestamp with time zone NOT NULL,
  "verified_by" uuid REFERENCES "users"("id"),
  "verified_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "enrollments_user_course_unique" UNIQUE("user_id","course_id")
);

CREATE TABLE "progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL REFERENCES "users"("id"),
  "material_id" uuid NOT NULL REFERENCES "materials"("id"),
  "completed_at" timestamp with time zone,
  CONSTRAINT "progress_user_material_unique" UNIQUE("user_id","material_id")
);

CREATE TABLE "certificates" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL REFERENCES "users"("id"),
  "course_id" uuid NOT NULL REFERENCES "courses"("id"),
  "verification_code" text NOT NULL UNIQUE,
  "issued_at" timestamp with time zone DEFAULT now() NOT NULL,
  "pdf_url" text
);

CREATE TABLE "audit_logs" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "actor_id" uuid REFERENCES "users"("id"),
  "action" text NOT NULL,
  "target_type" text NOT NULL,
  "target_id" uuid,
  "metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "settings" (
  "key" text PRIMARY KEY NOT NULL,
  "value" jsonb NOT NULL
);

CREATE INDEX "courses_slug_idx" ON "courses" ("slug");
CREATE INDEX "courses_status_idx" ON "courses" ("status");
CREATE INDEX "modules_course_order_idx" ON "modules" ("course_id","order");
CREATE INDEX "materials_module_order_idx" ON "materials" ("module_id","order");
CREATE INDEX "enrollments_user_idx" ON "enrollments" ("user_id");
CREATE INDEX "enrollments_course_idx" ON "enrollments" ("course_id");
CREATE INDEX "enrollments_status_idx" ON "enrollments" ("status");
CREATE INDEX "certificates_code_idx" ON "certificates" ("verification_code");
CREATE INDEX "audit_logs_target_idx" ON "audit_logs" ("target_type","target_id");
CREATE INDEX "audit_logs_action_idx" ON "audit_logs" ("action");
