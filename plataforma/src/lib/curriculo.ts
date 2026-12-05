// Link para o Gerador de Currículo com IA da Emprego Em Foco.
// Quando o aluno vem de um curso, o gerador já inclui o curso na seção "Cursos" do currículo.
export const GERADOR_CURRICULO_URL = "https://curriculo.empregoemfoco.com/";

export function linkCurriculo(curso?: { title: string; hours?: number | null } | null, ano?: number): string {
  if (!curso?.title) return `${GERADOR_CURRICULO_URL}?origem=cursos`;
  const qs = new URLSearchParams({ curso: curso.title, origem: "cursos" });
  if (curso.hours) qs.set("horas", String(curso.hours));
  qs.set("ano", String(ano ?? new Date().getFullYear()));
  return `${GERADOR_CURRICULO_URL}?${qs.toString()}`;
}
