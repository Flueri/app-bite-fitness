import Image from 'next/image'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[var(--branco-perola)] p-8">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <Image
            src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/145c1f25-9af7-4183-9eab-b844f468356d.jpg"
            alt="Lumi"
            width={50}
            height={50}
            className="rounded-full mr-4"
          />
          <h1 className="text-2xl font-bold text-[var(--grafite-translucido)]">Dashboard LumiFit</h1>
        </div>
        <nav className="space-x-4">
          <a href="/" className="text-[var(--azul-acinzentado-elegante)] hover:underline">Home</a>
          <a href="/add-meal" className="text-[var(--lavanda-acinzentado)] hover:underline">Adicionar Refeição</a>
          <a href="/add-exercise" className="text-[var(--azul-acinzentado-elegante)] hover:underline">Adicionar Exercício</a>
        </nav>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-[var(--lavanda-acinzentado)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-[var(--grafite-translucido)] mb-4">Calorias Hoje</h2>
          <p className="text-3xl font-bold text-[var(--grafite-translucido)]">1,850 / 2,200</p>
          <div className="w-full bg-[var(--branco-perola)] rounded-full h-2 mt-2">
            <div className="bg-[var(--grafite-translucido)] h-2 rounded-full" style={{width: '84%'}}></div>
          </div>
        </div>

        <div className="bg-[var(--azul-acinzentado-elegante)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-[var(--grafite-translucido)] mb-4">Macros</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Proteína:</span>
              <span>120g / 150g</span>
            </div>
            <div className="flex justify-between">
              <span>Carboidratos:</span>
              <span>200g / 250g</span>
            </div>
            <div className="flex justify-between">
              <span>Gordura:</span>
              <span>60g / 80g</span>
            </div>
          </div>
        </div>

        <div className="bg-[var(--grafite-translucido)] text-[var(--branco-perola)] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Exercícios Hoje</h2>
          <ul className="space-y-2">
            <li>Corrida: 5km</li>
            <li>Musculação: 45min</li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-[var(--grafite-translucido)] mb-4">Refeições de Hoje</h2>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-[var(--grafite-translucido)]">Café da Manhã</h3>
            <p className="text-[var(--azul-acinzentado-elegante)]">Aveia com frutas - 350 cal</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-[var(--grafite-translucido)]">Almoço</h3>
            <p className="text-[var(--azul-acinzentado-elegante)]">Salada de frango - 450 cal</p>
          </div>
        </div>
      </div>
    </div>
  )
}