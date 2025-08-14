export const runtime = 'nodejs';

import { sql } from './lib/db';
import { createCase, deleteCase } from './actions/cases';

type Case = {
  id: number;
  title: string;
  description: string | null;
  created_at: string;
};

export default async function Home() {
  await sql`
    CREATE TABLE IF NOT EXISTS cases (
      id serial PRIMARY KEY,
      title text NOT NULL,
      description text,
      created_at timestamptz DEFAULT now()
    )
  `;

  const result = await sql<Case>`
    SELECT id, title, description, created_at
    FROM cases
    ORDER BY created_at DESC
  `;
  const rows: Case[] = result.rows;

  return (
    <main style={{ maxWidth: 680, margin: '32px auto', padding: '0 16px', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>案例管理（Next.js + Vercel Postgres）</h1>

      <section style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 8, marginBottom: 24 }}>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>新增案例</h2>
        <form action={createCase} style={{ display: 'grid', gap: 12 }}>
          <input name="title" placeholder="标题（必填）" required style={{ padding: 10, border: '1px solid #d1d5db', borderRadius: 6 }} />
          <textarea name="description" placeholder="描述（可选）" rows={4} style={{ padding: 10, border: '1px solid #d1d5db', borderRadius: 6 }} />
          <button type="submit" style={{ padding: '10px 14px', background: '#111827', color: '#fff', borderRadius: 6, border: 0 }}>
            保存
          </button>
        </form>
      </section>

      <section>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>案例列表</h2>
        {rows.length === 0 ? (
          <p style={{ color: '#6b7280' }}>暂无数据，先新增一个吧。</p>
        ) : (
          <ul style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}>
            {rows.map((item: Case) => (
              <li key={item.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.title}</div>
                    {item.description && <div style={{ color: '#4b5563', marginTop: 4 }}>{item.description}</div>}
                    <div style={{ color: '#9ca3af', marginTop: 6, fontSize: 12 }}>{new Date(item.created_at).toLocaleString()}</div>
                  </div>
                  <form action={deleteCase.bind(null, item.id)}>
                    <button type="submit" style={{ padding: '8px 12px', background: '#ef4444', color: '#fff', borderRadius: 6, border: 0 }}>
                      删除
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}