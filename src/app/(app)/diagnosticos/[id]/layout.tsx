import { prisma } from "@/lib/db";

// Rutas de diagnóstico a prerenderizar en el export estático (una por diagnóstico de la
// base demo). Aplica a todas las páginas hijas del segmento [id].
export async function generateStaticParams() {
  const diagnosticos = await prisma.diagnostico.findMany({ select: { id: true } });
  return diagnosticos.map((d) => ({ id: d.id }));
}

export default function DiagnosticoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
