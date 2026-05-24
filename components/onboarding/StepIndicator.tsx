interface StepIndicatorProps {
  current: number; // 1-based
  total: number;
}

export function StepIndicator({ current, total }: StepIndicatorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              i + 1 <= current ? "bg-gold-500" : "bg-forest-700"
            }`}
          />
        ))}
      </div>
      <p className="text-muted-500 text-xs font-medium tracking-wide uppercase">
        Step {current} of {total}
      </p>
    </div>
  );
}
