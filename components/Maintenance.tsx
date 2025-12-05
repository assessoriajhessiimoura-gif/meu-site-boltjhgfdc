export default function Maintenance() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-purple-50 to-stone-50">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-square md:aspect-auto">
              <img
                src="/whatsapp_image_2025-11-29_at_20.21.39_(1).jpeg"
                alt="Manutenção de Cílios"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10"></div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-stone-700">
                Manutenção <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">Profissional</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-purple-300 to-amber-400 mb-8 rounded-full"></div>

              <div className="space-y-6">
                <div className="group hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-gradient-to-r from-purple-50 to-stone-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-stone-700 mb-2">
                      Manutenções dos Volumes
                    </h3>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">
                      R$ 130,00
                    </p>
                  </div>
                </div>

                <div className="group hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-gradient-to-r from-purple-50 to-stone-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-stone-700 mb-2">
                      Manutenção Mega Volume
                    </h3>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">
                      R$ 180,00
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-stone-600 text-sm">
                Mantenha seus cílios sempre perfeitos com nossas manutenções regulares.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
