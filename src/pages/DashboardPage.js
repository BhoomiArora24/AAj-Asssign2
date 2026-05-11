import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Download,
  RefreshCw,
  ArrowRight,
  Circle,
  TruckIcon,
} from "lucide-react";
import { mockOrders, computeKPIs, recentActivity } from "../data/mockData";
import KPICard from "../components/ui/KPICard";
import StatusBadge from "../components/ui/StatusBadge";
import ShipmentDrawer from "../components/shipments/ShipmentDrawer";
import { formatDate, formatCurrency } from "../utils/helpers";

const activityTypeConfig = {
  delivered: { color: "bg-green-500", icon: CheckCircle2 },
  delayed: { color: "bg-amber-500", icon: AlertTriangle },
  new: { color: "bg-blue-500", icon: Plus },
  intransit: { color: "bg-purple-500", icon: TruckIcon },
  exception: { color: "bg-red-500", icon: AlertTriangle },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const kpis = useMemo(() => computeKPIs(mockOrders), []);
  const [trackingOrder, setTrackingOrder] = useState(null);

  const recentOrders = useMemo(
    () =>
      [...mockOrders]
        .sort((a, b) => b.orderDate.localeCompare(a.orderDate))
        .slice(0, 6),
    [],
  );

  const KPI_CONFIG = [
    {
      title: "Total Orders",
      value: kpis.totalOrders,
      icon: Package,
      color: "blue",
      trend: 8,
      trendLabel: "vs last month",
      subtitle: "All time orders",
    },
    {
      title: "Delivered",
      value: kpis.deliveredOrders,
      icon: CheckCircle2,
      color: "green",
      trend: 12,
      trendLabel: "vs last month",
      subtitle: `${Math.round((kpis.deliveredOrders / kpis.totalOrders) * 100)}% success rate`,
    },
    {
      title: "Pending Shipments",
      value: kpis.pendingShipments,
      icon: Clock,
      color: "amber",
      trend: -3,
      trendLabel: "vs last month",
      subtitle: "Requires action",
    },
    {
      title: "Delayed",
      value: kpis.delayedShipments,
      icon: AlertTriangle,
      color: "red",
      trend: 2,
      trendLabel: "vs last month",
      subtitle: "Needs escalation",
    },
  ];

  const handleTrack = (orderId) => {
    const o = mockOrders.find((x) => x.id === orderId);
    if (o) setTrackingOrder(o);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CONFIG.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2 card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-bold text-gray-900">Recent Orders</h2>
            <button
              onClick={() => navigate("/orders")}
              className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              View all <ArrowRight size={13} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead className="bg-gray-50/70">
                <tr>
                  {["Order", "Customer", "Status", "Value", "Date", ""].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="table-row">
                    <td className="table-td">
                      <p className="text-xs font-bold text-gray-900">
                        {order.id}
                      </p>
                      <p className="text-[10px] text-gray-400">{order.awb}</p>
                    </td>
                    <td className="table-td">
                      <p className="text-xs font-medium text-gray-800 max-w-[120px] truncate">
                        {order.customer}
                      </p>
                    </td>
                    <td className="table-td">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="table-td">
                      <span className="text-xs font-semibold text-gray-900">
                        {formatCurrency(order.value)}
                      </span>
                    </td>
                    <td className="table-td">
                      <span className="text-xs text-gray-600">
                        {formatDate(order.orderDate)}
                      </span>
                    </td>
                    <td className="table-td">
                      <button
                        onClick={() => setTrackingOrder(order)}
                        className="text-[10px] font-medium text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        Track →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity feed */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-bold text-gray-900">Recent Activity</h2>
            <button className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 transition-colors">
              <RefreshCw size={14} />
            </button>
          </div>
          <div className="p-4 space-y-0 max-h-[400px] overflow-y-auto">
            {recentActivity.map((item, idx) => {
              const config =
                activityTypeConfig[item.type] || activityTypeConfig.new;
              const Icon = config.icon;
              const isLast = idx === recentActivity.length - 1;
              return (
                <div key={item.id} className="flex gap-3 group">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${config.color}`}
                    >
                      <Icon size={12} className="text-white" />
                    </div>
                    {!isLast && (
                      <div className="w-px h-full min-h-[20px] bg-gray-100 my-1" />
                    )}
                  </div>
                  <div className="pb-3 flex-1 min-w-0">
                    <p className="text-xs text-gray-700 leading-snug">
                      {item.message}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-gray-400">
                        {item.time}
                      </span>
                      {item.orderId && (
                        <button
                          onClick={() => handleTrack(item.orderId)}
                          className="text-[10px] font-medium text-primary-600 hover:text-primary-700 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          Track →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-5">
        <h2 className="text-sm font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              icon: Plus,
              label: "Orders",
              color: "bg-primary-600 text-white hover:bg-primary-700",
              action: () => navigate("/orders"),
            },
            {
              icon: Search,
              label: "Track Shipment",
              color: "bg-blue-600 text-white hover:bg-blue-700",
              action: () => navigate("/shipments"),
            },
            // {
            //   icon: Download,
            //   label: "Export Report",
            //   color: "bg-green-600 text-white hover:bg-green-700",
            //   action: () => {},
            // },
            {
              icon: AlertTriangle,
              label: "View Delays",
              color: "bg-amber-500 text-white hover:bg-amber-600",
              action: () => navigate("/orders"),
            },
          ].map(({ icon: Icon, label, color, action }) => (
            <button
              key={label}
              onClick={action}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl font-medium text-sm transition-all active:scale-95 shadow-sm ${color}`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {trackingOrder && (
        <ShipmentDrawer
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
        />
      )}
    </div>
  );
}
