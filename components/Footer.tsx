import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-stone-100 to-purple-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-stone-600 flex items-center justify-center gap-2">
            Feito com <Heart className="w-4 h-4 text-amber-400 fill-amber-400" /> por Bianca Moura Lash Designer
          </p>
          <p className="text-stone-500 text-sm mt-2">
            © 2024 Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
