import { buildResumeDocx } from "@/lib/ResumeDocx";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const docx = await buildResumeDocx();

  return new Response(new Uint8Array(docx), {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition":
        'attachment; filename="Dinesh_Bamaniya_Resume.docx"',
      "Content-Length": String(docx.byteLength),
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    },
  });
}
