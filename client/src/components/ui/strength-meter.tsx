import { motion } from "framer-motion";

interface StrengthMeterProps {
  score: number; // 0 to 4
}

export function StrengthMeter({ score }: StrengthMeterProps) {
  const bars = [0, 1, 2, 3];

  const getColor = (s: number) => {
    if (s === 0) return "bg-muted";
    if (s <= 1) return "bg-destructive";
    if (s === 2) return "bg-yellow-500";
    if (s === 3) return "bg-accent";
    return "bg-primary";
  };

  const getLabel = (s: number) => {
    switch (s) {
      case 0: return "NO PASSWORD";
      case 1: return "WEAK";
      case 2: return "FAIR";
      case 3: return "GOOD";
      case 4: return "STRONG";
      default: return "";
    }
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center text-xs font-mono tracking-wider">
        <span className="text-muted-foreground">STRENGTH_ANALYSIS</span>
        <span className={getColor(score).replace("bg-", "text-") + " font-bold"}>
          {getLabel(score)}
        </span>
      </div>
      <div className="flex gap-1 h-2">
        {bars.map((index) => (
          <motion.div
            key={index}
            className={`flex-1 rounded-sm ${index < score ? getColor(score) : "bg-muted/30"}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: index * 0.1 }}
          />
        ))}
      </div>
    </div>
  );
}
