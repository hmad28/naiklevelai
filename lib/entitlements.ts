import "server-only";
import { database } from "./db";

export type EntitlementStatus = "pending" | "approved" | "rejected";

export type Entitlement = {
  id: string;
  user_email: string;
  user_name: string | null;
  material_slug: string;
  status: EntitlementStatus;
  submitted_at: string;
  reviewed_at: string | null;
  reviewer_email: string | null;
};

export async function findEntitlement(email: string, materialSlug: string) {
  const sql = database();
  const rows = await sql`
    select id, user_email, user_name, material_slug, status, submitted_at, reviewed_at, reviewer_email
    from material_access
    where lower(user_email) = lower(${email}) and material_slug = ${materialSlug}
    limit 1
  `;
  return (rows[0] as Entitlement | undefined) ?? null;
}

export async function requestEntitlement(input: { email: string; name?: string | null; materialSlug: string }) {
  const sql = database();
  const id = crypto.randomUUID();
  const rows = await sql`
    insert into material_access (id, user_email, user_name, material_slug, status, submitted_at)
    values (${id}, ${input.email.toLowerCase()}, ${input.name ?? null}, ${input.materialSlug}, 'pending', now())
    on conflict (user_email, material_slug) do update set
      user_name = excluded.user_name,
      submitted_at = case when material_access.status = 'approved' then material_access.submitted_at else now() end,
      status = case when material_access.status = 'approved' then 'approved' else 'pending' end,
      reviewed_at = case when material_access.status = 'approved' then material_access.reviewed_at else null end,
      reviewer_email = case when material_access.status = 'approved' then material_access.reviewer_email else null end
    returning id, user_email, user_name, material_slug, status, submitted_at, reviewed_at, reviewer_email
  `;
  return rows[0] as Entitlement;
}

export async function listEntitlements() {
  const sql = database();
  const rows = await sql`
    select id, user_email, user_name, material_slug, status, submitted_at, reviewed_at, reviewer_email
    from material_access
    order by submitted_at desc
  `;
  return rows as Entitlement[];
}

export async function reviewEntitlement(input: { id: string; decision: EntitlementStatus; reviewerEmail: string }) {
  const sql = database();
  const rows = await sql`
    update material_access
    set status = ${input.decision}, reviewed_at = now(), reviewer_email = ${input.reviewerEmail.toLowerCase()}
    where id = ${input.id}
    returning id, user_email, user_name, material_slug, status, submitted_at, reviewed_at, reviewer_email
  `;
  return (rows[0] as Entitlement | undefined) ?? null;
}
