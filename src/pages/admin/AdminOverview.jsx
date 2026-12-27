import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, IndianRupee, AlertTriangle, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR, formatShortDate } from '../../utils/format';

function getStatusBadgeClass(status) {
  if (status === 'Delivered') return 'badge badge-success';
  if (status === 'Cancelled') return 'badge badge-danger';
  if (status === 'Pending') return 'badge badge-warning';
  return 'badge badge-gold';
}

export function AdminOverview() {
  const { products, categories, orders } = useStore();

  const totalSales = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  const lowStockProducts = products.filter((p) => p.stock <= 10);
  const recentOrders = orders.slice(0, 5);

  const categoryBreakdown = categories.map((cat) => {
    const count = products.filter((p) => p.categoryId === cat.id).length;
    const pct = products.length ? Math.round((count / products.length) * 100) : 0;
    return { ...cat, count, pct };
  });

  return (
    <>
      {/* KPI Cards */}
      <section className="kpi-grid" aria-label="Store metrics">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Products</div>
            <div className="kpi-value">{products.length}</div>
            <div className="kpi-sub">Across {categories.length} categories</div>
          </div>
          <div className="kpi-icon">
            <Package size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Orders (Demo)</div>
            <div className="kpi-value">{orders.length}</div>
            <div className="kpi-sub">
              {orders.filter((o) => o.status === 'Pending').length} pending confirmation
            </div>
          </div>
          <div className="kpi-icon gold">
            <ShoppingCart size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Sales (Sample Data)</div>
            <div className="kpi-value">{formatINR(totalSales)}</div>
            <div className="kpi-sub">Excludes cancelled demo orders</div>
          </div>
          <div className="kpi-icon green">
            <IndianRupee size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Low Stock Alerts</div>
            <div className="kpi-value">{lowStockProducts.length}</div>
            <div className="kpi-sub">Items with 10 or fewer units</div>
          </div>
          <div className="kpi-icon warn">
            <AlertTriangle size={21} />
          </div>
        </div>
      </section>

      {/* Main Split Panels */}
      <div className="admin-overview-grid">
        <section className="admin-panel">
          <div className="admin-panel-header">
            <h2>Recent Demo Orders</h2>
            <Link to="/admin/orders" className="admin-btn admin-btn-secondary">
              Manage Orders <ArrowRight size={14} />
            </Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>
                    <td>
                      <div>{order.customer.fullName}</div>
                      <small style={{ color: '#64748b' }}>{order.customer.city}</small>
                    </td>
                    <td>{formatShortDate(order.createdAt)}</td>
                    <td>
                      <strong>{formatINR(order.total)}</strong>
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(order.status)}>{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-header">
            <h2>Catalog by Category</h2>
            <Link to="/admin/categories" style={{ fontSize: 12.5, color: '#8a5a12', fontWeight: 600 }}>
              View All
            </Link>
          </div>
          <div className="cat-bar-list">
            {categoryBreakdown.map((cat) => (
              <div key={cat.id} className="cat-bar-row">
                <div className="cat-bar-meta">
                  <span style={{ fontWeight: 500, color: '#1f2937' }}>{cat.name}</span>
                  <span style={{ color: '#64748b' }}>{cat.count} items</span>
                </div>
                <div className="cat-bar-track">
                  <div className="cat-bar-fill" style={{ width: `${Math.max(6, cat.pct)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Low Stock Watchlist */}
      {lowStockProducts.length > 0 && (
        <section className="admin-panel">
          <div className="admin-panel-header">
            <h2>Low Stock Watchlist</h2>
            <Link to="/admin/products" className="admin-btn admin-btn-secondary">
              Update Stock
            </Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Remaining Stock</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="admin-prod-cell">
                        <img src={p.images[0]} alt={p.name} />
                        <strong>{p.name}</strong>
                      </div>
                    </td>
                    <td>{p.sku}</td>
                    <td>{formatINR(p.price)}</td>
                    <td>
                      <span className={p.stock === 0 ? 'badge badge-danger' : 'badge badge-warning'}>
                        {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
