import { Check, ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageProps {
  speed: number;
  price: number;
  isPopular?: boolean;
  onSelect: (planName: string) => void;
}

export function PackageCard({ speed, price, isPopular, onSelect }: PackageProps) {
  const planName = `${speed} Mbps`;

  return (
    <div
      className={cn(
        "relative bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col h-full",
        isPopular
          ? "border-primary shadow-xl shadow-primary/10 scale-105 z-10"
          : "border-slate-100 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:border-primary/30"
      )}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-slate-500 font-medium text-sm uppercase tracking-wide mb-2">Home Fiber</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-slate-900">{speed}</span>
          <span className="text-xl font-medium text-slate-500">Mbps</span>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-medium text-slate-500 align-top mt-1">KES</span>
          <span className="text-5xl font-bold text-primary tracking-tight">{price}</span>
          <span className="text-slate-400 font-medium">/mo</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8 flex-grow">
        <li className="flex items-center gap-3 text-slate-600">
          <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
            <Check className="w-3.5 h-3.5 text-green-600" />
          </div>
          <span className="text-sm">Unlimited Data</span>
        </li>
        <li className="flex items-center gap-3 text-slate-600">
          <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
            <Check className="w-3.5 h-3.5 text-green-600" />
          </div>
          <span className="text-sm">Free Installation</span>
        </li>
        <li className="flex items-center gap-3 text-slate-600">
          <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
            <Check className="w-3.5 h-3.5 text-green-600" />
          </div>
          <span className="text-sm">24/7 Support</span>
        </li>
        {speed >= 20 && (
          <li className="flex items-center gap-3 text-slate-600">
            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Zap className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-sm font-medium text-primary">Priority Traffic</span>
          </li>
        )}
      </ul>

      <button
        onClick={() => onSelect(planName)}
        className={cn(
          "w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200",
          isPopular
            ? "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/40 hover:-translate-y-0.5"
            : "bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200"
        )}
      >
        Choose Plan <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
