// Seed de la MAQUETA (GitHub Pages). Se ejecuta después de prisma/seed.ts y deja el
// diagnóstico demo con todos los dominios respondidos, evidencias, brechas, riesgos y
// plan de tratamiento, de modo que el sitio estático tenga contenido en cada pantalla.
//
// Uso: DATABASE_URL="file:./demo.db" npx tsx prisma/seed-demo.ts

import { PrismaClient } from "@prisma/client";
import { generarBrechas, type RespuestaBrechaInput } from "../src/lib/engines/brechas";
import { generarRiesgos, type BrechaRiesgoInput } from "../src/lib/engines/riesgos";
import { generarPlan, type BrechaPlanInput } from "../src/lib/engines/plan";
import { CONSENTIMIENTO_VERSION } from "../src/lib/consentimiento";

const prisma = new PrismaClient();

const MS_DIA = 24 * 60 * 60 * 1000;

/**
 * Perfil de respuestas por dominio: el patrón se recorre cíclicamente sobre las preguntas.
 * Está calibrado para que el radar de madurez muestre dominios en distintos niveles
 * (de Crítico a Alto) y para que el motor de brechas tenga material en todos ellos.
 */
const PATRON_POR_DOMINIO: Record<number, string[]> = {
  1: ["1", "0", "2", "1", "2", "3"],
  2: ["2", "3", "2", "1", "3", "2"],
  3: ["3", "3", "4", "2", "3", "3"],
  4: ["4", "3", "4", "4", "3", "5"],
  5: ["2", "2", "1", "3", "2", "2"],
  6: ["5", "4", "4", "5", "4", "4"],
  7: ["1", "2", "2", "0", "1", "2"],
  8: ["3", "4", "3", "3", "4", "3"],
  9: ["2", "3", "3", "N_A", "2", "3"],
  10: ["0", "1", "1", "2", "1", "0"],
};

/** Comentario justificativo, obligatorio para 0/1/2/N_A/OTRO. */
const COMENTARIOS: Record<string, string[]> = {
  "0": [
    "No existe control ni responsable asignado; se aborda en el plan de tratamiento.",
    "Sin práctica formalizada a la fecha del levantamiento.",
  ],
  "1": [
    "Existe de manera informal y depende de personas específicas.",
    "Se ejecuta sin procedimiento escrito ni registro de respaldo.",
  ],
  "2": [
    "Implementado parcialmente: cubre solo algunas áreas de la organización.",
    "Existe el documento pero no está difundido ni actualizado.",
  ],
  N_A: [
    "La organización no realiza este tratamiento; se revisará en la próxima evaluación.",
  ],
};

/**
 * Estado del dominio según su orden: muestra el flujo completo (cerrado → en validación →
 * en ejecución) y deja los dominios 7 a 10 abiertos para que el visitante pueda responder.
 */
function estadoDominio(orden: number): string {
  if (orden <= 4) return "COMPLETADO";
  if (orden <= 6) return "EN_VALIDACION";
  return "EN_EJECUCION";
}

async function main() {
  const diagnostico = await prisma.diagnostico.findFirstOrThrow({
    orderBy: { createdAt: "asc" },
  });

  // Fechas relativas al build: el plan queda con acciones vencidas y acciones vigentes.
  const hoy = new Date();
  const fechaInicio = new Date(hoy.getTime() - 45 * MS_DIA);
  await prisma.diagnostico.update({
    where: { id: diagnostico.id },
    data: {
      fechaInicio,
      fechaCierre: new Date(hoy.getTime() + 60 * MS_DIA),
      estado: "CON_PLAN",
    },
  });

  const responsable = await prisma.user.findFirstOrThrow({
    where: { role: "RESPONSABLE_DOMINIO" },
  });

  // El consentimiento informado ya está otorgado: en la maqueta esa pantalla es
  // informativa y no debe interponerse al recorrido.
  await prisma.user.updateMany({
    data: { consentimientoVersion: CONSENTIMIENTO_VERSION, consentimientoFecha: hoy },
  });

  // ── Respuestas de todos los dominios ──
  console.log("Respondiendo los 10 dominios...");
  const dds = await prisma.diagnosticoDominio.findMany({
    where: { diagnosticoId: diagnostico.id },
    include: {
      dominio: { select: { orden: true } },
      respuestas: { include: { pregunta: true }, orderBy: { pregunta: { orden: "asc" } } },
    },
  });

  for (const dd of dds) {
    const patron = PATRON_POR_DOMINIO[dd.dominio.orden] ?? ["2", "3", "2"];
    for (let i = 0; i < dd.respuestas.length; i++) {
      const r = dd.respuestas[i];
      const valor = patron[i % patron.length];
      const opciones = COMENTARIOS[valor];
      await prisma.respuesta.update({
        where: { id: r.id },
        data: {
          valor,
          estado: dd.dominio.orden <= 4 ? "VALIDADA" : "RESPONDIDA",
          comentario: opciones ? opciones[i % opciones.length] : null,
          respondidoPorId: responsable.id,
        },
      });
    }
    await prisma.diagnosticoDominio.update({
      where: { id: dd.id },
      data: { estado: estadoDominio(dd.dominio.orden) },
    });
  }

  // ── Evidencias de ejemplo: preguntas con evidencia obligatoria bien respondidas ──
  console.log("Adjuntando evidencias de ejemplo...");
  const conEvidencia = await prisma.respuesta.findMany({
    where: {
      diagnosticoDominio: { diagnosticoId: diagnostico.id },
      valor: { in: ["3", "4", "5"] },
      pregunta: { evidenciaObligatoria: true },
    },
    include: { pregunta: { select: { texto: true } } },
    take: 24,
  });

  const TIPOS = ["Política", "Procedimiento", "Registro", "Matriz", "Acta"];
  for (let i = 0; i < conEvidencia.length; i++) {
    const r = conEvidencia[i];
    await prisma.evidencia.create({
      data: {
        respuestaId: r.id,
        nombre: `${TIPOS[i % TIPOS.length]} — ${r.pregunta.texto.slice(0, 60)}.pdf`,
        tipoDocumental: TIPOS[i % TIPOS.length],
        mimeType: "application/pdf",
        tamano: 120_000 + i * 4_500,
        version: "1.0",
        // Dos tercios validadas, el resto en revisión: el índice de preparación lo refleja.
        estado: i % 3 === 0 ? "EN_REVISION" : "VALIDADA",
        vigencia: new Date(hoy.getTime() + 300 * MS_DIA),
        subidoPorId: responsable.id,
      },
    });
  }

  // ── Motor de brechas ──
  console.log("Generando brechas...");
  const ddsFull = await prisma.diagnosticoDominio.findMany({
    where: { diagnosticoId: diagnostico.id, incluido: true },
    include: {
      dominio: { select: { orden: true, nombre: true } },
      respuestas: { include: { pregunta: true, evidencias: { select: { id: true } } } },
    },
  });

  const inputsBrecha: RespuestaBrechaInput[] = ddsFull.flatMap((dd) =>
    dd.respuestas
      .filter((r) => r.valor != null)
      .map((r) => ({
        respuestaId: r.id,
        valor: r.valor,
        comentario: r.comentario,
        tieneEvidencia: r.evidencias.length > 0,
        pregunta: {
          orden: r.pregunta.orden,
          texto: r.pregunta.texto,
          evidenciaObligatoria: r.pregunta.evidenciaObligatoria,
        },
        dominio: { orden: dd.dominio.orden, nombre: dd.dominio.nombre },
      }))
  );

  const brechas = generarBrechas(inputsBrecha);
  await prisma.brecha.deleteMany({ where: { diagnosticoId: diagnostico.id } });
  await prisma.brecha.createMany({
    data: brechas.map((b) => ({
      diagnosticoId: diagnostico.id,
      respuestaId: b.respuestaId,
      codigo: b.codigo,
      descripcion: b.descripcion,
      tipo: b.tipo,
      criticidad: b.criticidad,
      accionRecomendada: b.accionRecomendada,
      evidenciaEsperada: b.evidenciaEsperada,
    })),
  });
  console.log(`  ${brechas.length} brechas.`);

  // ── Motor de riesgos ──
  console.log("Generando riesgos...");
  const brechasBD = await prisma.brecha.findMany({
    where: { diagnosticoId: diagnostico.id },
    include: {
      respuesta: {
        select: {
          diagnosticoDominio: { select: { dominio: { select: { orden: true, nombre: true } } } },
        },
      },
    },
  });

  const inputsRiesgo: BrechaRiesgoInput[] = brechasBD.map((b) => ({
    brechaId: b.id,
    codigo: b.codigo,
    descripcion: b.descripcion,
    tipo: b.tipo as BrechaRiesgoInput["tipo"],
    criticidad: b.criticidad,
    dominio: {
      orden: b.respuesta?.diagnosticoDominio.dominio.orden ?? 0,
      nombre: b.respuesta?.diagnosticoDominio.dominio.nombre ?? "—",
    },
  }));

  const riesgos = generarRiesgos(inputsRiesgo);
  await prisma.riesgo.deleteMany({ where: { diagnosticoId: diagnostico.id } });
  await prisma.riesgo.createMany({
    data: riesgos.map((r) => ({
      diagnosticoId: diagnostico.id,
      brechaId: r.brechaId,
      descripcion: r.descripcion,
      causa: r.causa,
      consecuencia: r.consecuencia,
      probabilidad: r.probabilidad,
      impacto: r.impacto,
      nivel: r.nivel,
      controlExistente: r.controlExistente || null,
      mitigacion: r.mitigacion,
    })),
  });
  console.log(`  ${riesgos.length} riesgos.`);

  // ── Motor de plan de tratamiento ──
  console.log("Generando plan de tratamiento...");
  const inputsPlan: BrechaPlanInput[] = brechasBD.map((b) => ({
    brechaId: b.id,
    codigo: b.codigo,
    descripcion: b.descripcion,
    criticidad: b.criticidad,
    accionRecomendada: b.accionRecomendada,
    evidenciaEsperada: b.evidenciaEsperada,
    responsableSugerido: b.responsableSugerido,
  }));

  const acciones = generarPlan(inputsPlan);
  await prisma.accionTratamiento.deleteMany({ where: { diagnosticoId: diagnostico.id } });
  await prisma.accionTratamiento.createMany({
    data: acciones.map((a) => ({
      diagnosticoId: diagnostico.id,
      brechaId: a.brechaId,
      descripcion: a.descripcion,
      responsable: a.responsable,
      prioridad: a.prioridad,
      esfuerzo: a.esfuerzo,
      plazo: new Date(fechaInicio.getTime() + a.plazoDias * MS_DIA),
      evidenciaEsperada: a.evidenciaEsperada,
    })),
  });

  // Seguimiento: una parte de las acciones ya avanzó, para que el plan y el roadmap
  // no se vean recién creados.
  const accionesBD = await prisma.accionTratamiento.findMany({
    where: { diagnosticoId: diagnostico.id },
    orderBy: [{ prioridad: "asc" }, { plazo: "asc" }],
  });
  for (let i = 0; i < accionesBD.length; i++) {
    const a = accionesBD[i];
    if (i % 5 === 0) {
      await prisma.accionTratamiento.update({
        where: { id: a.id },
        data: { estado: "CERRADA", avance: 100, validacionConsultor: true },
      });
      await prisma.brecha.update({ where: { id: a.brechaId! }, data: { estado: "CERRADA" } });
    } else if (i % 5 === 1 || i % 5 === 2) {
      await prisma.accionTratamiento.update({
        where: { id: a.id },
        data: { estado: "EN_CURSO", avance: 30 + ((i * 7) % 50) },
      });
      await prisma.brecha.update({ where: { id: a.brechaId! }, data: { estado: "EN_TRATAMIENTO" } });
    }
  }
  console.log(`  ${acciones.length} acciones.`);

  console.log("\nMaqueta lista.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
