// Status badge styles
export const statusStyles = {
  'Delivered':   { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500',  border: 'border-green-100' },
  'In Transit':  { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500',   border: 'border-blue-100' },
  'Pending':     { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500',  border: 'border-amber-100' },
  'Processing':  { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500', border: 'border-purple-100' },
  'Delayed':     { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500',    border: 'border-red-100' },
  'Cancelled':   { bg: 'bg-gray-100',  text: 'text-gray-600',   dot: 'bg-gray-400',   border: 'border-gray-200' },
  'Out for Delivery': { bg: 'bg-cyan-50', text: 'text-cyan-700', dot: 'bg-cyan-500', border: 'border-cyan-100' },
  'Exception':   { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500', border: 'border-orange-100' },
  'Pending Pickup': { bg: 'bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-500', border: 'border-yellow-100' },
};

export const priorityStyles = {
  'Critical': { bg: 'bg-red-50',    text: 'text-red-700' },
  'Express':  { bg: 'bg-orange-50', text: 'text-orange-700' },
  'Standard': { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

export const formatCurrency = (v) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

export const formatDate = (d) => {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const timelineTypeStyles = {
  success: { dot: 'bg-green-500', line: 'border-green-200', text: 'text-green-700' },
  info:    { dot: 'bg-blue-500',  line: 'border-blue-200',  text: 'text-blue-700' },
  warning: { dot: 'bg-amber-500', line: 'border-amber-200', text: 'text-amber-700' },
  error:   { dot: 'bg-red-500',   line: 'border-red-200',   text: 'text-red-700' },
};
