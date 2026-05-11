import React from 'react';
import { statusStyles } from '../../utils/helpers';

export default function StatusBadge({ status, size = 'sm' }) {
  const s = statusStyles[status] || statusStyles['Pending'];
  const sizeClass = size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-xs';
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${sizeClass} ${s.bg} ${s.text} ${s.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dot}`} />
      {status}
    </span>
  );
}
