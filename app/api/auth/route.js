import bcrypt from 'bcryptjs';
import { db, Admin } from '@/lib/db';
import { login, logout, currentAdmin, deny } from '@/lib/auth';

let fails = 0, until = 0;
const error = (message, status = 400) => Response.json({ error: message }, { status });
const limited = () => error('Too many attempts. Try again in 10 minutes.', 429);
function wrongPassword(message) {
  if (++fails >= 5) { until = Date.now() + 600000; fails = 0; }
  return error(message, 401);
}
export async function POST(req) {
  if (Date.now() < until) return limited();
  const { email, password } = await req.json();
  await db();
  let a = await Admin.findOne();
  if (!a) a = await Admin.create({ email: process.env.ADMIN_EMAIL, hash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) });
  if (typeof email !== 'string' || email.trim().toLowerCase() !== a.email.trim().toLowerCase() ||
      typeof password !== 'string' || !(await bcrypt.compare(password, a.hash))) {
    return wrongPassword('Wrong email or password');
  }
  fails = 0;
  await login(a);
  return Response.json({ ok: true });
}

export async function GET() {
  const admin = await currentAdmin();
  if (!admin) return deny();
  return Response.json({ email: admin.email }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function DELETE() { await logout(); return Response.json({ ok: true }); }
