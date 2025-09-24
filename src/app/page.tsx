import { fetchData } from "@/utils/api";
import Acomodacao from "@/widgets/Acomodacoes";
import BarraPesquisa from "@/widgets/BarraPesquisa";
import BarraSuperior from "@/widgets/BarraSuperior";
import NavegacaoAbasHorizontal from "@/widgets/NavegacaoAbasHorizontal";
import Rodape from "@/widgets/Rodape";

export default async function Home() {

  const dados = await fetchData();

  return (
    <>
      <header className="container mx-auto">
        <BarraSuperior />
        <BarraPesquisa />
      </header>

      <main className="container mx-auto py-6">
        <NavegacaoAbasHorizontal icons={dados.icons}/>
        <Acomodacao accommodation={dados.accommodation}/>
      </main>

      <footer className="bg-gray-300">
        <Rodape />
      </footer>
    </>
  );
}
