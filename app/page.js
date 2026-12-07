import Confetti from "./confetti";

async function getTotalContents() {
  const response = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
    { next: { revalidate: 60 } },
  );
  return Number(response.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Página Quebrada</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar para quem
        trabalha com tecnologia e precisa consumir conteúdos com valor concreto.
      </p>
      <p>
        Total de conteúdos publicados no TabNews:{" "}
        <strong>{total.toLocaleString("pt-BR")}</strong>
      </p>
      <a href="https://www.tabnews.com.br/">Acesse o TabNews oficial</a>
    </main>
  );
}
