import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function KPICard({
  title,
  value,
  icon: Icon,
  color,
  trend,
  trendLabel,
  subtitle,
}) {
  const colorMap = {
    blue: { bg: "bg-blue-50", icon: "text-blue-600", iconBg: "bg-blue-100" },
    green: {
      bg: "bg-green-50",
      icon: "text-green-600",
      iconBg: "bg-green-100",
    },
    amber: {
      bg: "bg-amber-50",
      icon: "text-amber-600",
      iconBg: "bg-amber-100",
    },
    red: { bg: "bg-red-50", icon: "text-red-600", iconBg: "bg-red-100" },
  };
  const c = colorMap[color] || colorMap.blue;

  return (
    <div className="card p-5 hover:shadow-card-hover transition-shadow duration-200 animate-fadeIn">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            {title}
          </p>

          <p className="text-2xl sm:text-3xl font-bold text-gray-900 leading-none mb-1">
            {value}
          </p>

          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>

        <div
          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${c.iconBg}`}
        >
          <Icon className={`${c.icon} w-4 h-4 sm:w-5 sm:h-5`} />
        </div>
      </div>
      {trend !== undefined && (
        <div
          className={`flex items-center gap-1 mt-3 text-xs font-medium ${trend >= 0 ? "text-green-600" : "text-red-600"}`}
        >
          {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>
            {Math.abs(trend)}% {trendLabel}
          </span>
        </div>
      )}
    </div>
  );
}
