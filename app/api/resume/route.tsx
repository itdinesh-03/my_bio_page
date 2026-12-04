import { renderToBuffer } from "@react-pdf/renderer";
import ResumePdf from "@/lib/ResumePdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const pdf = await renderToBuffer(<ResumePdf />);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition":
        'attachment; filename="Dinesh_Bamaniya_Resume.pdf"',
      "Content-Length": String(pdf.byteLength),
      "Content-Type": "application/pdf",
    },
  });
}
