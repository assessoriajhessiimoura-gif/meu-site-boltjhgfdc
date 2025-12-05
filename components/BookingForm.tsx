import { useState } from 'react';
import { Send } from 'lucide-react';

const procedures = [
  { name: 'Volume Brasileiro', price: 'R$165,00' },
  { name: 'Volume Fox', price: 'R$165,00' },
  { name: 'Volume Fox Marrom', price: 'R$165,00' },
  { name: 'Volume Europeu', price: 'R$165,00' },
  { name: 'Mega Volume', price: 'R$220,00' },
];

export default function BookingForm() {
  const [selectedProcedure, setSelectedProcedure] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProcedure) return;

    const message = `Olá Bianca! Quero agendar esse procedimento: ${selectedProcedure}.`;
    const whatsappUrl = `https://wa.me/5531910288653?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-stone-700">
              Agende seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-400">Horário</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-300 to-amber-400 mx-auto rounded-full"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="procedure" className="block text-stone-700 font-semibold mb-3">
                Escolha seu Procedimento
              </label>
              <select
                id="procedure"
                value={selectedProcedure}
                onChange={(e) => setSelectedProcedure(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-stone-200 focus:border-purple-300 focus:ring-4 focus:ring-purple-100 transition-all duration-300 text-stone-700 font-medium appearance-none cursor-pointer hover:border-purple-200"
                required
              >
                <option value="">Selecione um procedimento</option>
                {procedures.map((proc, index) => (
                  <option key={index} value={`${proc.name} ${proc.price}`}>
                    {proc.name} - {proc.price}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-300 to-amber-400 hover:from-purple-400 hover:to-amber-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              Enviar no WhatsApp
            </button>
          </form>

          <p className="text-center text-stone-500 text-sm mt-6">
            Você será redirecionado para o WhatsApp para confirmar seu agendamento
          </p>
        </div>
      </div>
    </section>
  );
}
