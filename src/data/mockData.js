// Mock Orders Data — 80 realistic logistics orders
const CUSTOMERS = [
  'Reliance Industries', 'Tata Motors', 'Mahindra & Mahindra', 'Infosys Ltd',
  'HCL Technologies', 'Wipro Limited', 'Bajaj Auto', 'Hero MotoCorp',
  'Asian Paints', 'Hindustan Unilever', 'ITC Limited', 'Nestle India',
  'Dabur India', 'Godrej Consumer', 'Pidilite Industries', 'Marico Limited',
  'Emami Group', 'Jyothy Labs', 'Berger Paints', 'Kansai Nerolac',
];

const ORIGINS = [
  'Mumbai, MH', 'Delhi, DL', 'Bangalore, KA', 'Chennai, TN',
  'Hyderabad, TS', 'Kolkata, WB', 'Ahmedabad, GJ', 'Pune, MH',
  'Surat, GJ', 'Jaipur, RJ',
];

const DESTINATIONS = [
  'Lucknow, UP', 'Patna, BR', 'Bhopal, MP', 'Indore, MP',
  'Nagpur, MH', 'Coimbatore, TN', 'Kochi, KL', 'Visakhapatnam, AP',
  'Chandigarh, PB', 'Guwahati, AS', 'Bhubaneswar, OD', 'Vadodara, GJ',
];

const CARRIERS = ['BlueDart Express', 'DTDC Courier', 'Delhivery', 'Ekart Logistics', 'Ecom Express', 'Shadowfax', 'XpressBees'];

export const ORDER_STATUSES = {
  DELIVERED: 'Delivered',
  PENDING: 'Pending',
  IN_TRANSIT: 'In Transit',
  DELAYED: 'Delayed',
  CANCELLED: 'Cancelled',
  PROCESSING: 'Processing',
};

export const SHIPMENT_STATUSES = {
  DELIVERED: 'Delivered',
  IN_TRANSIT: 'In Transit',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELAYED: 'Delayed',
  EXCEPTION: 'Exception',
  PENDING_PICKUP: 'Pending Pickup',
};

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randNum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

const formatDate = (d) => d.toISOString().split('T')[0];

const generateTimeline = (status, orderDate) => {
  const events = [
    { status: 'Order Placed', date: formatDate(orderDate), time: '09:14 AM', note: 'Order received and confirmed', type: 'success' },
    { status: 'Processing', date: formatDate(addDays(orderDate, 1)), time: '11:30 AM', note: 'Documents verified, ready for dispatch', type: 'info' },
  ];
  if (['In Transit', 'Delivered', 'Delayed', 'Out for Delivery'].includes(status)) {
    events.push({ status: 'Picked Up', date: formatDate(addDays(orderDate, 2)), time: '08:00 AM', note: 'Package picked up by carrier', type: 'success' });
    events.push({ status: 'In Transit', date: formatDate(addDays(orderDate, 3)), time: '02:45 PM', note: 'Package in transit — hub sorting complete', type: 'info' });
  }
  if (status === 'Delayed') {
    events.push({ status: 'Delay Flagged', date: formatDate(addDays(orderDate, 5)), time: '07:20 AM', note: 'Weather disruption at Nagpur hub — expected delay 1-2 days', type: 'warning' });
  }
  if (['Delivered', 'Out for Delivery'].includes(status)) {
    events.push({ status: 'Out for Delivery', date: formatDate(addDays(orderDate, 5)), time: '06:30 AM', note: 'Package out for final delivery', type: 'success' });
  }
  if (status === 'Delivered') {
    events.push({ status: 'Delivered', date: formatDate(addDays(orderDate, 5)), time: '11:52 AM', note: 'Delivered and signed by consignee', type: 'success' });
  }
  return events;
};

const statuses = [
  ORDER_STATUSES.DELIVERED, ORDER_STATUSES.DELIVERED, ORDER_STATUSES.DELIVERED,
  ORDER_STATUSES.IN_TRANSIT, ORDER_STATUSES.IN_TRANSIT,
  ORDER_STATUSES.PENDING, ORDER_STATUSES.PROCESSING,
  ORDER_STATUSES.DELAYED, ORDER_STATUSES.CANCELLED,
];

export const mockOrders = Array.from({ length: 80 }, (_, i) => {
  const id = i + 1;
  const orderDate = addDays(new Date('2025-04-01'), -randNum(0, 60));
  const status = rand(statuses);
  const weight = (randNum(5, 500) / 10).toFixed(1);
  const value = randNum(2000, 150000);
  const customer = rand(CUSTOMERS);
  const origin = rand(ORIGINS);
  const destination = rand(DESTINATIONS);
  const carrier = rand(CARRIERS);
  const awb = `AAJ${String(100000 + id).padStart(6, '0')}`;

  const shipmentStatus =
    status === 'Delivered' ? SHIPMENT_STATUSES.DELIVERED :
    status === 'In Transit' ? rand([SHIPMENT_STATUSES.IN_TRANSIT, SHIPMENT_STATUSES.OUT_FOR_DELIVERY]) :
    status === 'Delayed' ? SHIPMENT_STATUSES.DELAYED :
    status === 'Cancelled' ? SHIPMENT_STATUSES.EXCEPTION :
    SHIPMENT_STATUSES.PENDING_PICKUP;

  return {
    id: `ORD-${String(id).padStart(4, '0')}`,
    awb,
    customer,
    origin,
    destination,
    carrier,
    status,
    shipmentStatus,
    weight: parseFloat(weight),
    value,
    quantity: randNum(1, 50),
    orderDate: formatDate(orderDate),
    estimatedDelivery: formatDate(addDays(orderDate, 6)),
    actualDelivery: status === 'Delivered' ? formatDate(addDays(orderDate, 5)) : null,
    priority: rand(['Standard', 'Standard', 'Express', 'Critical']),
    category: rand(['Electronics', 'Apparel', 'FMCG', 'Automotive', 'Industrial', 'Pharma']),
    timeline: generateTimeline(shipmentStatus, orderDate),
    notes: status === 'Delayed'
      ? 'Shipment delayed due to adverse weather conditions at transit hub.'
      : status === 'Cancelled'
      ? 'Order cancelled by customer request. Refund processed.'
      : null,
  };
});

// Compute KPIs
export const computeKPIs = (orders) => ({
  totalOrders: orders.length,
  deliveredOrders: orders.filter(o => o.status === ORDER_STATUSES.DELIVERED).length,
  pendingShipments: orders.filter(o => [ORDER_STATUSES.PENDING, ORDER_STATUSES.PROCESSING, ORDER_STATUSES.IN_TRANSIT].includes(o.status)).length,
  delayedShipments: orders.filter(o => o.status === ORDER_STATUSES.DELAYED).length,
});

export const recentActivity = [
  { id: 1, type: 'delivered', message: 'Order ORD-0073 delivered to Lucknow, UP', time: '2 min ago', orderId: 'ORD-0073' },
  { id: 2, type: 'delayed', message: 'Shipment AAJ100045 flagged as delayed — weather disruption', time: '14 min ago', orderId: 'ORD-0045' },
  { id: 3, type: 'new', message: 'New order ORD-0080 received from Reliance Industries', time: '28 min ago', orderId: 'ORD-0080' },
  { id: 4, type: 'intransit', message: 'ORD-0062 picked up by BlueDart Express', time: '45 min ago', orderId: 'ORD-0062' },
  { id: 5, type: 'delivered', message: 'Order ORD-0058 successfully delivered', time: '1 hr ago', orderId: 'ORD-0058' },
  { id: 6, type: 'exception', message: 'Exception raised on ORD-0031 — address mismatch', time: '2 hr ago', orderId: 'ORD-0031' },
  { id: 7, type: 'new', message: 'Bulk import: 5 new orders from Tata Motors', time: '3 hr ago', orderId: null },
  { id: 8, type: 'delivered', message: 'Order ORD-0022 delivered — COD collected', time: '4 hr ago', orderId: 'ORD-0022' },
];
