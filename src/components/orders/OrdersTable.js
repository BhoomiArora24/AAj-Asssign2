import React, { memo } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, Eye, Truck, MoreHorizontal, Trash2 } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { formatDate, formatCurrency, priorityStyles } from '../../utils/helpers';

const SortIcon = memo(({ column, sortConfig }) => {
  if (sortConfig.key !== column) return <ChevronsUpDown size={12} className="text-gray-300" />;
  return sortConfig.direction === 'asc'
    ? <ChevronUp size={12} className="text-primary-600" />
    : <ChevronDown size={12} className="text-primary-600" />;
});

const COLUMNS = [
  { key: 'id',          label: 'Order ID',    sortable: true },
  { key: 'customer',    label: 'Customer',     sortable: true },
  { key: 'status',      label: 'Status',       sortable: true },
  { key: 'destination', label: 'Destination',  sortable: true },
  { key: 'carrier',     label: 'Carrier',      sortable: false },
  { key: 'orderDate',   label: 'Date',         sortable: true },
  { key: 'value',       label: 'Value',        sortable: true },
  { key: 'priority',    label: 'Priority',     sortable: true },
  { key: '_actions',    label: '',             sortable: false },
];

const OrderRow = memo(({ order, selected, onSelect, onView, sortConfig }) => {
  const ps = priorityStyles[order.priority] || priorityStyles.Standard;
  return (
    <tr className={`table-row ${selected ? 'bg-primary-50/50' : ''}`}>
      <td className="table-td w-10">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(order.id)}
          className="w-3.5 h-3.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
        />
      </td>
      <td className="table-td">
        <span className="font-semibold text-gray-900 text-xs">{order.id}</span>
        <p className="text-[10px] text-gray-400">{order.awb}</p>
      </td>
      <td className="table-td max-w-[160px]">
        <p className="font-medium text-gray-800 text-xs truncate">{order.customer}</p>
        <p className="text-[10px] text-gray-400">{order.category}</p>
      </td>
      <td className="table-td"><StatusBadge status={order.status} /></td>
      <td className="table-td">
        <p className="text-xs text-gray-700 truncate max-w-[130px]">{order.destination}</p>
        <p className="text-[10px] text-gray-400">{order.origin}</p>
      </td>
      <td className="table-td">
        <p className="text-xs text-gray-600 max-w-[110px] truncate">{order.carrier}</p>
      </td>
      <td className="table-td">
        <p className="text-xs text-gray-700">{formatDate(order.orderDate)}</p>
        {order.actualDelivery && (
          <p className="text-[10px] text-green-600">Del: {formatDate(order.actualDelivery)}</p>
        )}
      </td>
      <td className="table-td">
        <span className="text-xs font-medium text-gray-900">{formatCurrency(order.value)}</span>
        <p className="text-[10px] text-gray-400">{order.weight} kg</p>
      </td>
      <td className="table-td">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${ps.bg} ${ps.text}`}>
          {order.priority}
        </span>
      </td>
      <td className="table-td">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onView(order)}
            className="p-1.5 rounded-md hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors"
            title="Track Shipment"
          >
            <Eye size={14} />
          </button>
          <button
            className="p-1.5 rounded-md hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
            title="View Route"
          >
            <Truck size={14} />
          </button>
          <button
            className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 transition-colors"
            title="More Actions"
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
});

export default function OrdersTable({ orders, selectedIds, onSelect, onSelectAll, onView, sortConfig, onSort }) {
  const allSelected = orders.length > 0 && orders.every(o => selectedIds.has(o.id));
  const someSelected = orders.some(o => selectedIds.has(o.id));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px]">
        <thead className="bg-gray-50/80 border-b border-gray-100">
          <tr>
            <th className="table-th w-10">
              <input
                type="checkbox"
                checked={allSelected}
                ref={el => { if (el) el.indeterminate = someSelected && !allSelected; }}
                onChange={() => onSelectAll(allSelected ? [] : orders.map(o => o.id))}
                className="w-3.5 h-3.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
            </th>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                className="table-th"
                onClick={col.sortable ? () => onSort(col.key) : undefined}
              >
                <span className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && <SortIcon column={col.key} sortConfig={sortConfig} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {orders.map(order => (
            <OrderRow
              key={order.id}
              order={order}
              selected={selectedIds.has(order.id)}
              onSelect={onSelect}
              onView={onView}
              sortConfig={sortConfig}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
