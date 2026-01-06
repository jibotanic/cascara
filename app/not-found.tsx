import Link from 'next/link';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl mb-6">
        ☕
      </div>
      <h1 className="text-[34px] font-bold tracking-tight">Page introuvable</h1>
      <p className="text-[17px] text-[rgba(60,60,67,0.6)] mt-2 max-w-sm">
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <Link href="/" className="mt-8">
        <Button size="lg">Retour à l&apos;accueil</Button>
      </Link>
    </div>
  );
}
