import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { loadLocalEnv } from "./load-local-env.mjs";

loadLocalEnv();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

const sql = neon(databaseUrl);
const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "NaikLevelAdmin123!";
const studentPassword = process.env.SEED_STUDENT_PASSWORD ?? "NaikLevelStudent123!";

const adminHash = await bcrypt.hash(adminPassword, 12);
const studentHash = await bcrypt.hash(studentPassword, 12);

const [admin] = await sql`
  insert into users (name, email, password_hash, role, email_verified_at)
  values ('Matt NaikLevel', 'admin@naiklevel.ai', ${adminHash}, 'admin', now())
  on conflict (email) do update set
    name = excluded.name,
    password_hash = excluded.password_hash,
    role = excluded.role,
    status = 'active',
    updated_at = now()
  returning id
`;

const [student] = await sql`
  insert into users (name, email, password_hash, role, email_verified_at)
  values ('Student Demo', 'student@naiklevel.ai', ${studentHash}, 'student', now())
  on conflict (email) do update set
    name = excluded.name,
    password_hash = excluded.password_hash,
    role = excluded.role,
    status = 'active',
    updated_at = now()
  returning id
`;

const courseRows = await sql`
  insert into courses (title, slug, description, outcome, thumbnail_url, price, quota, status, instructor_id)
  values
    (
      'Kelas OpenClaw dari Nol',
      'openclaw-dari-nol',
      'Bangun agent workflow dari setup sampai deploy dengan studi kasus otomatisasi nyata untuk kreator dan operator.',
      'Peserta dapat membuat agent, menghubungkan tool, dan menjalankan workflow produksi kecil secara mandiri.',
      '/images/qris-openclaw.jpeg',
      39000,
      25,
      'published',
      ${admin.id}
    ),
    (
      'PromptOps untuk Bisnis Kecil',
      'promptops-bisnis-kecil',
      'Framework prompt, SOP, dan template operasional untuk mempercepat riset, konten, dan customer support.',
      'Peserta punya playbook prompt reusable dan sistem evaluasi output untuk tim kecil.',
      null,
      59000,
      30,
      'published',
      ${admin.id}
    )
  on conflict (slug) do update set
    title = excluded.title,
    description = excluded.description,
    outcome = excluded.outcome,
    price = excluded.price,
    quota = excluded.quota,
    status = excluded.status,
    instructor_id = excluded.instructor_id,
    updated_at = now()
  returning id, slug
`;

const openClaw = courseRows.find((course) => course.slug === "openclaw-dari-nol");

await sql`delete from modules where course_id = ${openClaw.id}`;

const moduleRows = await sql`
  insert into modules (course_id, title, "order")
  values
    (${openClaw.id}, 'Fondasi OpenClaw', 1),
    (${openClaw.id}, 'Build Agent Pertama', 2),
    (${openClaw.id}, 'Deploy dan Operasi', 3)
  returning id, title
`;

const foundation = moduleRows.find((module) => module.title === "Fondasi OpenClaw");
const build = moduleRows.find((module) => module.title === "Build Agent Pertama");
const deploy = moduleRows.find((module) => module.title === "Deploy dan Operasi");

await sql`
  insert into materials (module_id, title, type, content_url, content_text, is_preview, "order")
  values
    (${foundation.id}, 'Setup workspace dan akun', 'video', 'https://www.youtube.com/', null, true, 1),
    (${foundation.id}, 'Mental model agent workflow', 'text', null, 'Materi artikel: cara berpikir workflow agent untuk pekerjaan produksi.', false, 2),
    (${foundation.id}, 'Checklist keamanan API key', 'pdf', '/attachments/security-checklist.pdf', null, false, 3),
    (${build.id}, 'Menghubungkan tool dan command', 'video', 'https://www.youtube.com/', null, false, 1),
    (${build.id}, 'Workflow riset otomatis', 'video', 'https://www.youtube.com/', null, false, 2),
    (${deploy.id}, 'Deploy workflow produksi kecil', 'video', 'https://www.youtube.com/', null, false, 1)
`;

await sql`
  insert into enrollments (user_id, course_id, status, amount_expected, expires_at)
  values (${student.id}, ${openClaw.id}, 'active', 39003, now() + interval '24 hours')
  on conflict (user_id, course_id) do update set status = 'active', updated_at = now()
`;

await sql`
  insert into settings (key, value)
  values
    ('platform', '{"name":"NaikLevel AI","brandColor":"#f3ff37"}'::jsonb),
    ('payment', '{"qrisUrl":"/images/qris-openclaw.jpeg","adminWa":"+6281234567890","instagram":"@naiklevel.ai"}'::jsonb)
  on conflict (key) do update set value = excluded.value
`;

console.log("Seed complete.");
console.log("Admin: admin@naiklevel.ai /", adminPassword);
console.log("Student: student@naiklevel.ai /", studentPassword);
