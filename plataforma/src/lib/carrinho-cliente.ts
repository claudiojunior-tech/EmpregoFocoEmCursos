// Carrinho de cursos guardado no navegador (mesma chave usada na página inicial: public/index.html).
export const CHAVE_CARRINHO = "efc_carrinho";

export function lerCarrinho(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]");
    return Array.isArray(v) ? [...new Set(v.filter((s) => typeof s === "string" && /^[a-z0-9-]{2,80}$/.test(s)))].slice(0, 30) : [];
  } catch { return []; }
}

export function salvarCarrinho(slugs: string[]) {
  try { localStorage.setItem(CHAVE_CARRINHO, JSON.stringify([...new Set(slugs)].slice(0, 30))); } catch {}
}

export function adicionarAoCarrinho(slug: string) {
  const c = lerCarrinho();
  if (!c.includes(slug)) salvarCarrinho([...c, slug]);
}

export function removerDoCarrinho(slug: string) {
  salvarCarrinho(lerCarrinho().filter((s) => s !== slug));
}

export function limparCarrinho() {
  try { localStorage.removeItem(CHAVE_CARRINHO); } catch {}
}
