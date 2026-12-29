import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TropicalCornerFoliage } from '../components/IllustrativeArt';
import { GardenRabbitMotif } from '../components/motion/GardenMotion';

export function NotFoundPage() {
  return (
    <div className="relative overflow-hidden min-h-[70vh] flex items-center justify-center bg-[#5E1D07] px-5 py-20 text-center text-[#FFF6EC]">
      <TropicalCornerFoliage side="left" className="w-56 h-56 absolute bottom-0 left-0 opacity-65 pointer-events-none" />
      <TropicalCornerFoliage side="right" className="w-56 h-56 absolute bottom-0 right-0 opacity-65 pointer-events-none" />
      <div className="relative z-10 max-w-md space-y-5">
        <GardenRabbitMotif className="w-24 h-20 mx-auto" />
        <p className="eyebrow-label text-[#93D3A3]">404 · Path Not Found</p>
        <h1 className="font-display-sora font-extrabold text-4xl text-[#FFF6EC]">
          This Garden Path Is Uncharted
        </h1>
        <p className="text-sm sm:text-base text-[#FCE3C6]">
          The page you are looking for may have moved or does not exist. Let us guide you back to Trinity and I.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F07824] hover:bg-[#D96414] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
