import React, { useState, useMemo } from "react";
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Truck,
  X,
} from "lucide-react";
import { mockOrders } from "../data/mockData";
import StatusBadge from "../components/ui/StatusBadge";
import ShipmentDrawer from "../components/shipments/ShipmentDrawer";
import { formatDate } from "../utils/helpers";
import { useDebounce } from "../hooks/useDebounce";

const TABS = [
  { key: "All", label: "All Shipments", icon: Truck },
  { key: "In Transit", label: "In Transit", icon: Clock },
  { key: "Delayed", label: "Delayed", icon: AlertTriangle },
  { key: "Delivered", label: "Delivered", icon: CheckCircle2 },
];

function ShipmentCard({ order, onTrack }) {
  const isDelayed = order.status === "Delayed";
  return (
    <div
      onClick={() => onTrack(order)}
      className={`card p-4 cursor-pointer hover:shadow-card-hover transition-all duration-150 active:scale-[0.99] ${isDelayed ? "border-amber-200 bg-amber-50/30" : ""}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-gray-900">{order.id}</span>
            {isDelayed && (
              <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-full">
                <AlertTriangle size={9} /> Delayed
              </span>
            )}
          </div>
          <p className="text-[10px] text-gray-400 mt-0.5">AWB: {order.awb}</p>
        </div>
        <StatusBadge status={order.shipmentStatus} />
      </div>

      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
          <span className="truncate">{order.origin}</span>
        </div>
        <div className="ml-[3px] w-px h-3 bg-gray-200" />
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="w-1.5 h-1.5 rounded-full bg-primary-600 flex-shrink-0" />
          <span className="truncate">{order.destination}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div>
          <p className="text-[10px] text-gray-400">{order.customer}</p>
          <p className="text-[10px] text-gray-500">{order.carrier}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-400">Est. Delivery</p>
          <p className="text-xs font-semibold text-gray-700">
            {formatDate(order.estimatedDelivery)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ShipmentsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchRaw, setSearchRaw] = useState("");
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 18;
  const search = useDebounce(searchRaw, 300);

  const filtered = useMemo(() => {
    let data = [...mockOrders];
    if (activeTab !== "All") data = data.filter((o) => o.status === activeTab);
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.awb.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.destination.toLowerCase().includes(q),
      );
    }
    return data;
  }, [activeTab, search]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filtered.slice(startIndex, startIndex + itemsPerPage);
  }, [filtered, currentPage]);

  const tabCounts = useMemo(
    () => ({
      All: mockOrders.length,
      "In Transit": mockOrders.filter((o) => o.status === "In Transit").length,
      Delayed: mockOrders.filter((o) => o.status === "Delayed").length,
      Delivered: mockOrders.filter((o) => o.status === "Delivered").length,
    }),
    [],
  );

  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, search]);

  return (
    <div className="p-4 sm:p-6 animate-fadeIn">
      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 mb-5 overflow-x-auto shadow-card">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
              activeTab === key
                ? "bg-primary-600 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
            }`}
          >
            <Icon size={13} />
            {label}
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                activeTab === key
                  ? "bg-white/20 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {tabCounts[key]}
            </span>
          </button>
        ))}
      </div>

      <div className="relative mb-5">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={searchRaw}
          onChange={(e) => setSearchRaw(e.target.value)}
          placeholder="Search by order ID, AWB, customer, destination…"
          className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        {searchRaw && (
          <button
            onClick={() => setSearchRaw("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <p className="text-xs text-gray-500 mb-3">
        <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
        shipments
      </p>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center py-16 text-center">
          <Truck size={32} className="text-gray-300 mb-3" />
          <p className="text-sm font-semibold text-gray-600">
            No shipments found
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Try a different search or tab.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginatedOrders.map((order) => (
            <ShipmentCard
              key={order.id}
              order={order}
              onTrack={setTrackingOrder}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                  currentPage === page
                    ? "bg-primary-600 text-white"
                    : "bg-white border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}

      {trackingOrder && (
        <ShipmentDrawer
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
        />
      )}
    </div>
  );
}
