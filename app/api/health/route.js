import os from "os";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ status: "ok", host: os.hostname(), time: new Date().toISOString() });
}
