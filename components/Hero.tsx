export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-700">
              Sobre <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">Mim</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-300 to-amber-400 mb-6 rounded-full"></div>
            <p className="text-lg text-stone-600 leading-relaxed">
              Sou <span className="font-semibold text-purple-400">Bianca Moura</span>, Lash Designer especializada em realçar a beleza do olhar com técnica, segurança e personalização. Meu objetivo é entregar resultados leves, duradouros e adaptados para cada cliente.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-amber-200 rounded-3xl transform rotate-3 opacity-50"></div>
              <img
                src="/whatsapp_image_2025-11-29_at_21.16.18.jpeg"
                alt="Bianca Moura - Lash Designer"
                className="relative rounded-3xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
