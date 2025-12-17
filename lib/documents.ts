export type DocMeta = {
  title: string;
  path: string; // relative to public, e.g. /Archivos/...
  type: string;
};

export const documents: DocMeta[] = [
  {
    title: "Respuesta DANE (2025-04-14)",
    path: "/Archivos/202510026270%20RESPUESTA%20DANE.pdf",
    type: "PDF",
  },
  {
    title: "Respuesta Audiencia Pública Secretaría de Gobierno",
    path: "/Archivos/20255820291381%20RESPUESTA%20AUDIENCIA%20P%C3%9ABLICA%20SECRETARIA%20DE%20GOBIERNO.pdf",
    type: "PDF",
  },
  {
    title: "Acta y Estatutos ASOTINTAL (modificado)",
    path: "/Archivos/ASAMBLEA%20Y%20ESTATUTOS%20ASOCIACI%C3%93N%20DE%20COMERCIANTES%20TINTAL%20modificADO.docx",
    type: "DOCX",
  },
  {
    title: "Concepto 177-2025 Superservicios",
    path: "/Archivos/CONCEPTO%20177-2025%20SUPERINTENDENCIA%20DE%20DE%20SERVICIOS%20P%C3%9ABLICOS%20DOMICILIARIPS.pdf",
    type: "PDF",
  },
  {
    title: "Concepto Superservicios (presentación)",
    path: "/Archivos/CONCEPTO%20SUPERINTENDENCIA.pptx",
    type: "PPTX",
  },
  {
    title: "Derecho de Petición ACOPI - Cuestionario",
    path: "/Archivos/DERECHO%20DE%20PETICI%C3%93N%20ACOPI%20%20CUESTIONARIO.pptx",
    type: "PPTX",
  },
  {
    title: "Derecho de Petición para Audiencia Pública (2)",
    path: "/Archivos/DERECHO%20DE%20PETICI%C3%93N%20PARA%20AUDIENCIA%20P%C3%9ABLICA%20(2).pdf",
    type: "PDF",
  },
  {
    title: "Derecho de Petición para Audiencia Pública ACOPI",
    path: "/Archivos/DERECHO%20DE%20PETICI%C3%93N%20PARA%20AUDIENCIA%20P%C3%9ABLICA%20ACOPI.pdf",
    type: "PDF",
  },
  {
    title: "Respuesta Personería",
    path: "/Archivos/DOC-20250424-WA0146.%20(1)%20RESPUESTA%20PERSONER%C3%8DA.pdf",
    type: "PDF",
  },
  {
    title: "Dossier Documentos Comerciantes ASOTINTAL",
    path: "/Archivos/DOCUMENTOS%20COMERCIANTES%20ASOTINTAL.pdf",
    type: "PDF",
  },
];