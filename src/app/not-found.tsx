import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__card">
        <BrandMark size={48} />
        <span className="eyebrow eyebrow--lime">404</span>
        <h1>This page took a wrong turn.</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="btn btn--lime">
          <ArrowLeft size={17} /> Back to home
        </Link>
      </div>
    </main>
  );
}
