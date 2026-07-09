'use client';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className="flex h-[24px] w-[24px] items-center justify-center rounded-[8px]"
        style={{ background: light ? '#f7fcf2' : '#15300c' }}
      >
        <span className="h-[7px] w-[7px] rounded-full" style={{ background: '#caffb8' }} />
      </span>
      <span
        className="text-[19px] font-bold tracking-[-0.02em]"
        style={{ color: light ? '#f7fcf2' : '#15300c' }}
      >
        safwah
      </span>
    </div>
  );
}
