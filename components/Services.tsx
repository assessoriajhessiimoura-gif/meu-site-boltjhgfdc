import { useState } from 'react';

interface Service {
  name: string;
  price: string;
  image: string;
}

const services: Service[] = [
  {
    name: 'Volume Brasileiro',
    price: 'R$ 165,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.39.jpeg',
  },
  {
    name: 'Volume Fox',
    price: 'R$ 165,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.39_(1).jpeg',
  },
  {
    name: 'Volume Fox Marrom',
    price: 'R$ 165,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.38_(2).jpeg',
  },
  {
    name: 'Volume Europeu',
    price: 'R$ 165,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.38_(1).jpeg',
  },
  {
    name: 'Mega Volume',
    price: 'R$ 220,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.39.jpeg',
  },
  {
    name: 'Mega Volume',
    price: 'R$ 220,00',
    image: '/whatsapp_image_2025-11-29_at_20.21.38_(2).jpeg',
  },
];

export default function Services() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-white/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-700">
            Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">Procedimentos</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-300 to-amber-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
              className={`group cursor-pointer transition-all duration-500 ${
                activeCard === index ? 'animate-swing' : ''
              }`}
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-stone-700 mb-2 group-hover:text-purple-400 transition-colors">
                    {service.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">
                      {service.price}
                    </span>
                    <span className="text-amber-400 text-sm">✨</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
