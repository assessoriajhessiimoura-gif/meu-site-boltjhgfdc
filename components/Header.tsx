import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-amber-400 mr-2" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-300 via-stone-400 to-amber-400 bg-clip-text text-transparent">
            Bianca Moura Lash Designer
          </h1>
        </div>
      </div>
    </header>
  );
}
