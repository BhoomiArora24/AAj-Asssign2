import React, { useState, useCallback, useEffect } from "react";
import { Download, RefreshCw, Plus } from "lucide-react";
import { useOrders } from "../hooks/useOrders";
import { usePagination } from "../hooks/usePagination";
import OrdersTable from "../components/orders/OrdersTable";
import OrderFilters from "../components/orders/OrderFilters";
import BulkActionsBar from "../components/orders/BulkActionsBar";
import Pagination from "../components/ui/Pagination";
import EmptyState from "../components/ui/EmptyState";
import ShipmentDrawer from "../components/shipments/ShipmentDrawer";

const PAGE_SIZE = 15;

export default function OrdersPage() {
  const {
    orders,
    searchRaw,
    setSearchRaw,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    sortConfig,
    toggleSort,
    selectedIds,
    toggleSelect,
    selectAll,
    clearSelection,
    clearFilters,
  } = useOrders();

  const {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    reset,
    totalItems,
  } = usePagination(orders, PAGE_SIZE);
  const [trackingOrder, setTrackingOrder] = useState(null);

  // Reset pagination when filters change
  useEffect(() => {
    reset();
  }, [orders.length, searchRaw, statusFilter, priorityFilter, categoryFilter]);

  const activeFilterCount = [
    searchRaw,
    statusFilter !== "All",
    priorityFilter !== "All",
    categoryFilter !== "All",
  ].filter(Boolean).length;

  const handleSelectAll = useCallback(
    (ids) => {
      if (ids.length === 0) clearSelection();
      else selectAll(ids);
    },
    [selectAll, clearSelection],
  );

  return (
    <div className="p-4 sm:p-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs text-gray-500">
            <span className="font-semibold text-gray-700">{totalItems}</span>{" "}
            orders found
          </p>
        </div>
        
      </div>

      <div className="card overflow-hidden">
        <BulkActionsBar
          selectedCount={selectedIds.size}
          onClearSelection={clearSelection}
        />

        {/* Filters */}
        <OrderFilters
          searchRaw={searchRaw}
          onSearch={setSearchRaw}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          onClear={clearFilters}
          activeFilterCount={activeFilterCount}
        />

        {paginatedData.length === 0 ? (
          <EmptyState
            title="No orders match your filters"
            description="Try adjusting the search or filter criteria."
            action={
              activeFilterCount > 0 && (
                <button onClick={clearFilters} className="btn-primary text-xs">
                  Clear Filters
                </button>
              )
            }
          />
        ) : (
          <>
            <OrdersTable
              orders={paginatedData}
              selectedIds={selectedIds}
              onSelect={toggleSelect}
              onSelectAll={handleSelectAll}
              onView={setTrackingOrder}
              sortConfig={sortConfig}
              onSort={toggleSort}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              goToPage={goToPage}
              totalItems={totalItems}
              pageSize={PAGE_SIZE}
            />
          </>
        )}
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
