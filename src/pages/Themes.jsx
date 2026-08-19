import { Link } from 'react-router-dom';
import ThemePaletteBoard from '../components/ThemePaletteBoard';

export default function Themes() {
  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 sm:px-10">
          <Link to="/" className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900">
            &larr; Back to portfolio
          </Link>
        </div>
      </div>
      <div className="pt-14">
        <ThemePaletteBoard />
      </div>
    </>
  );
}
