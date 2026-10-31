import { MiniHudContent } from '@/components/hud/MiniHudContent';

export default function OverlayHudPage() {
  return (
    <div className="w-screen h-screen min-h-screen bg-[#070b12] text-slate-100 flex flex-col items-center justify-center p-2 sm:p-3 overflow-hidden select-none">
      <MiniHudContent isStandalone={true} />
    </div>
  );
}
