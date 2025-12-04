import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--branco-perola)] flex flex-col items-center justify-center p-8">
      <div className="text-center">
        <Image
          src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/145c1f25-9af7-4183-9eab-b844f468356d.jpg"
          alt="Lumi, o gato mascote"
          width={200}
          height={200}
          className="mx-auto mb-8 rounded-full"
        />
        <h1 className="text-4xl font-bold text-[var(--grafite-translucido)] mb-4">
          Bem-vindo ao LumiFit!
        </h1>
        <p className="text-lg text-[var(--azul-acinzentado-elegante)] mb-8">
          Seu companheiro felino para rastrear refeições, exercícios e alcançar suas metas de saúde.
        </p>
        <div className="space-y-4">
          <button className="bg-[var(--lavanda-acinzentado)] text-[var(--grafite-translucido)] px-6 py-3 rounded-lg font-semibold hover:bg-opacity-80 transition-colors">
            Adicionar Refeição
          </button>
          <button className="bg-[var(--azul-acinzentado-elegante)] text-[var(--grafite-translucido)] px-6 py-3 rounded-lg font-semibold hover:bg-opacity-80 transition-colors">
            Registrar Exercício
          </button>
          <button className="bg-[var(--grafite-translucido)] text-[var(--branco-perola)] px-6 py-3 rounded-lg font-semibold hover:bg-opacity-80 transition-colors">
            Ver Metas
          </button>
        </div>
      </div>
    </main>
  )
}