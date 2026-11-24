import Confete from "./confete";

export const dynamic = "force-dynamic";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { cache: "no-store" },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "1rem",
        textAlign: "center",
        fontFamily: "sans-serif",
      }}
    >
      <Confete />
      <h1>🚧 Em Construção 🚧</h1>
      <p>Reconstrução do TabNews conforme o curso.dev/ai</p>
      <p>
        {totalDeConteudos !== null
          ? `Total de conteúdos publicados no TabNews: ${totalDeConteudos.toLocaleString("pt-BR")}`
          : "Não foi possível carregar o total de conteúdos publicados no TabNews."}
      </p>
      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
