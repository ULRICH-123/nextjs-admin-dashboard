export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">
        DS
      </div>
      <div>
        <p className="text-lg font-bold text-dark dark:text-white">Djem&apos;s Stay</p>
        <p className="text-xs font-medium text-gray-500 dark:text-dark-6">Gestion hôtelière</p>
      </div>
    </div>
  );
}
