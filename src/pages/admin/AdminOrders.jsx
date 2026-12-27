import React, { useState, useMemo, useEffect } from 'react';
import { Eye, X, Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ORDER_STATUSES } from '../../data/seedOrders';
import { formatINR, formatShortDate } from '../../utils/format';

export function AdminOrders() {
  const { orders, updateOrderStatus, settings, updateSettings } = useStore();
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeOrder, setActiveOrder] = useState(null);
  const [deliveryFee, setDeliveryFee] = useState(String(settings.deliveryCharge));
  const [freeAbove, setFreeAbove] = useState(String(settings.freeDeliveryThreshold));

  useEffect(() => {
    setDeliveryFee(String(settings.deliveryCharge));
    setFreeAbove(String(settings.freeDeliveryThreshold));
  }, [settings.deliveryCharge, settings.freeDeliveryThreshold]);

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleSaveShipping = (e) => {
    e.preventDefault();
    updateSettings({
      deliveryCharge: Math.max(0, Number(deliveryFee) || 0),
      freeDeliveryThreshold: Math.max(0, Number(freeAbove) || 0),
    });
  };

  return (
    <>
      {/* Configurable Delivery Placeholder Panel */}
      <section className="admin-panel">
        <div className="admin-panel-header">
          <h2>Delivery Charge Configuration (Placeholder Rule)</h2>
        </div>
        <form
          onSubmit={handleSaveShipping}
          style={{
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'flex-end',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div className="form-field" style={{ width: 200 }}>
            <label className="form-label">Standard Delivery (₹)</label>
            <input
              type="number"
              min="0"
              className="form-input"
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(e.target.value)}
            />
          </div>
          <div className="form-field" style={{ width: 230 }}>
            <label className="form-label">Free Delivery Above (₹)</label>
            <input
              type="number"
              min="0"
              className="form-input"
              value={freeAbove}
              onChange={(e) => setFreeAbove(e.target.value)}
            />
          </div>
          <button type="submit" className="admin-btn admin-btn-primary" style={{ height: 42 }}>
            <Save size={15} /> Save Rule
          </button>
        </form>
      </section>

      {/* Orders Table */}
      <section className="admin-panel">
        <div className="admin-panel-header">
          <h2>Customer Orders ({filtered.length})</h2>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 160, paddingTop: 7, paddingBottom: 7 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {ORDER_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>{order.id}</strong>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{order.paymentMethod}</div>
                  </td>
                  <td>
                    <div>{order.customer.fullName}</div>
                    <small style={{ color: '#64748b' }}>
                      {order.customer.mobile} · {order.customer.city}
                    </small>
                  </td>
                  <td>{formatShortDate(order.createdAt)}</td>
                  <td>{order.items.reduce((sum, i) => sum + i.quantity, 0)} unit(s)</td>
                  <td>
                    <strong>{formatINR(order.total)}</strong>
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      aria-label={`Update status for ${order.id}`}
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => setActiveOrder(order)}
                      aria-label={`Inspect order ${order.id}`}
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 36, color: '#64748b' }}>
                    No orders found for this status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Order Detail Modal */}
      {activeOrder && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>Order Details — {activeOrder.id}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setActiveOrder(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="admin-modal-body">
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e6ed',
                  borderRadius: 10,
                  padding: 14,
                  fontSize: 13.5,
                  display: 'grid',
                  gap: 6,
                }}
              >
                <strong>{activeOrder.customer.fullName}</strong>
                <span>Mobile: {activeOrder.customer.mobile}</span>
                {activeOrder.customer.email && <span>Email: {activeOrder.customer.email}</span>}
                <span>
                  Address: {activeOrder.customer.address}, {activeOrder.customer.city},{' '}
                  {activeOrder.customer.state} – {activeOrder.customer.pinCode}
                </span>
                {activeOrder.customer.instructions && (
                  <span style={{ color: '#64748b' }}>
                    Note: {activeOrder.customer.instructions}
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={item.productId + idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      paddingBottom: 10,
                      borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 13.5 }}>{item.name}</strong>
                      <div style={{ fontSize: 12, color: '#64748b' }}>
                        {item.quantity} × {formatINR(item.price)}
                      </div>
                    </div>
                    <strong>{formatINR(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gap: 6, fontSize: 13.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Subtotal</span>
                  <span>{formatINR(activeOrder.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Delivery Charge</span>
                  <span>
                    {activeOrder.deliveryCharge === 0
                      ? 'Free'
                      : formatINR(activeOrder.deliveryCharge)}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 700,
                    fontSize: 16,
                    paddingTop: 8,
                    borderTop: '1px solid #e2e6ed',
                  }}
                >
                  <span>Total</span>
                  <span>{formatINR(activeOrder.total)}</span>
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={() => setActiveOrder(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
