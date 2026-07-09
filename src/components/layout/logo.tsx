'use client';

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[7px] bg-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-paper" />
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink">safwah</span>
    </div>
  );
}
