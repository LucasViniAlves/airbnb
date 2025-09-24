import Acomodacao from "@/components/Acomodacao"
import { Accommodation } from "@/types/AirbnbDados"
import Image from "next/image"
import Link from "next/link"

interface AcomodacoesProps {
  accommodation: Accommodation[]
}

const Acomodacoes = (
  props: AcomodacoesProps
) => {

  const acomodacoes = props.accommodation

  return (
    <section className="py-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {acomodacoes.map((acomodacoes, indice) => (
        <div key={indice}>
          <Link href={acomodacoes.slug}>
            <Acomodacao
              local={acomodacoes.location.description}
              anfitriao={acomodacoes.host}
              data={acomodacoes.date}
              preco={acomodacoes.price}
              avaliacao={acomodacoes.rating}
              preferidoHospedes={acomodacoes.hasBadge}
            >
              <Image className="w-full aspect-square object-cover rounded-xl"
                src={acomodacoes.photos[0].source}
                alt={acomodacoes.photos[0].description}
                width={300}
                height={300}
              />
            </Acomodacao>
          </Link>
        </div>
      ))}

    </section>
  )
}

export default Acomodacoes