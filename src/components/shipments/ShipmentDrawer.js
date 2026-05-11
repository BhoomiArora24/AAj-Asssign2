import React, { useEffect } from 'react';
import { X, Package, MapPin, Truck, Calendar, AlertTriangle, CheckCircle, Clock, FileText } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { formatDate, formatCurrency, timelineTypeStyles } from '../../utils/helpers';

const ProgressBar = ({ status }) => {
  const steps = ['Order Placed', 'Processing', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'];
  const statusStep = {
    'Pending Pickup': 1, 'Processing': 1, 'In Transit': 3,
    'Out for Delivery': 4, 'Delivered': 5, 'Delayed': 3, 'Exception': 2,
  };
  const current = statusStep[status] ?? 0;
  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, i) => (
          <div key={step} className="flex flex-col items-center gap-1 flex-1">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
              i <= current
                ? (status === 'Delayed' && i === current ? 'bg-amber-500 text-white' : 'bg-primary-600 text-white')
                : 'bg-gray-100 text-gray-400'
            }`}>
              {i < current ? '✓' : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`hidden`} />
            )}
          </div>
        ))}
      </div>
      {/* Connector line */}
      <div className="absolute top-3 left-3 right-3 h-px bg-gray-200 -z-0" />
      <div
        className={`absolute top-3 left-3 h-px -z-0 transition-all duration-500 ${status === 'Delayed' ? 'bg-amber-400' : 'bg-primary-600'}`}
        style={{ width: `${(current / (steps.length - 1)) * (100 - (6 / steps.length))}%` }}
      />
      <div className="flex justify-between mt-1">
        {steps.map((step, i) => (
          <p key={step} className={`text-[9px] text-center leading-tight flex-1 ${i <= current ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
            {step}
          </p>
        ))}
      </div>
    </div>
  );
};

export default function ShipmentDrawer({ order, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!order) return null;

  const isDelayed = order.status === 'Delayed';
  const isException = order.shipmentStatus === 'Exception';

  return (
    <>
      <div className="fixed inset-0 bg-black/25 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white z-50 shadow-2xl flex flex-col animate-slideInRight">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="text-base font-bold text-gray-900">{order.id}</h2>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-xs text-gray-400">AWB: {order.awb} · {order.carrier}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* Alert banner */}
          {(isDelayed || isException) && (
            <div className={`mx-4 mt-4 p-3 rounded-lg flex items-start gap-2.5 ${isDelayed ? 'bg-amber-50 border border-amber-200' : 'bg-red-50 border border-red-200'}`}>
              <AlertTriangle size={15} className={`flex-shrink-0 mt-0.5 ${isDelayed ? 'text-amber-600' : 'text-red-600'}`} />
              <div>
                <p className={`text-xs font-semibold ${isDelayed ? 'text-amber-800' : 'text-red-800'}`}>
                  {isDelayed ? 'Shipment Delayed' : 'Exception Flagged'}
                </p>
                <p className={`text-xs mt-0.5 ${isDelayed ? 'text-amber-700' : 'text-red-700'}`}>
                  {order.notes || 'Please review shipment status and take action.'}
                </p>
              </div>
            </div>
          )}

          {/* Progress */}
          <div className="p-5 border-b border-gray-50">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Shipment Progress</h3>
            <ProgressBar status={order.shipmentStatus} />
          </div>

          {/* Details grid */}
          <div className="p-5 border-b border-gray-50">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Order Details</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Package, label: 'Customer', value: order.customer },
                { icon: Truck, label: 'Carrier', value: order.carrier },
                { icon: MapPin, label: 'Origin', value: order.origin },
                { icon: MapPin, label: 'Destination', value: order.destination },
                { icon: Calendar, label: 'Order Date', value: formatDate(order.orderDate) },
                { icon: Calendar, label: 'Est. Delivery', value: formatDate(order.estimatedDelivery) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2 p-2.5 bg-gray-50 rounded-lg">
                  <Icon size={13} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-400 font-medium">{label}</p>
                    <p className="text-xs text-gray-800 font-medium truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="p-2.5 bg-gray-50 rounded-lg text-center">
                <p className="text-[10px] text-gray-400">Weight</p>
                <p className="text-sm font-bold text-gray-900">{order.weight} kg</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg text-center">
                <p className="text-[10px] text-gray-400">Value</p>
                <p className="text-sm font-bold text-gray-900">{formatCurrency(order.value)}</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg text-center">
                <p className="text-[10px] text-gray-400">Priority</p>
                <p className={`text-xs font-bold ${order.priority === 'Critical' ? 'text-red-600' : order.priority === 'Express' ? 'text-orange-600' : 'text-gray-700'}`}>
                  {order.priority}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="p-5">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Shipment Timeline</h3>
            <div className="space-y-0">
              {order.timeline.map((event, idx) => {
                const s = timelineTypeStyles[event.type] || timelineTypeStyles.info;
                const isLast = idx === order.timeline.length - 1;
                return (
                  <div key={idx} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 ${s.dot}`} />
                      {!isLast && <div className="w-px flex-1 bg-gray-200 my-1" />}
                    </div>
                    <div className={`pb-4 ${isLast ? '' : ''}`}>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs font-semibold text-gray-800">{event.status}</p>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${s.dot.replace('bg-', 'bg-').replace('-500', '-50')} ${s.text}`}>
                          {event.date}
                        </span>
                        <span className="text-[10px] text-gray-400">{event.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-start gap-1">
                        <FileText size={10} className="mt-0.5 flex-shrink-0 text-gray-400" />
                        {event.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 flex gap-2 flex-shrink-0">
          <button className="btn-secondary flex-1 justify-center">Download POD</button>
          {isDelayed && (
            <button className="btn-primary flex-1 justify-center">Escalate Issue</button>
          )}
          {!isDelayed && (
            <button className="btn-primary flex-1 justify-center">
              {order.status === 'Delivered' ? <><CheckCircle size={14} /> Verified</> : <><Clock size={14} /> Update Status</>}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
