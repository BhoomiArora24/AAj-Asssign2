import React from 'react';
import { Truck, X, Trash2, Download, Tag } from 'lucide-react';

export default function BulkActionsBar({ selectedCount, onClearSelection }) {
  if (selectedCount === 0) return null;
  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-primary-600 text-white animate-fadeIn">
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold">{selectedCount} order{selectedCount > 1 ? 's' : ''} selected</span>
        <div className="flex items-center gap-1">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-md text-xs font-medium transition-colors">
            <Truck size={12} /> Assign Carrier
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-md text-xs font-medium transition-colors">
            <Tag size={12} /> Update Status
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-md text-xs font-medium transition-colors">
            <Download size={12} /> Export
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/40 hover:bg-red-500/60 rounded-md text-xs font-medium transition-colors">
            <Trash2 size={12} /> Cancel
          </button>
        </div>
      </div>
      <button onClick={onClearSelection} className="p-1.5 rounded-md hover:bg-white/20 transition-colors">
        <X size={15} />
      </button>
    </div>
  );
}
