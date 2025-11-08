import React from 'react'

export default function AddToCart({ cart = [], onClose = () => {}, onRemove = () => {}, onChangeQty = () => {} }) {
  const total = cart.reduce((sum, it) => {
    const price = parseFloat(String(it.price || '').replace(/[^0-9.-]+/g, '')) || 0
    return sum + price * (it.qty || 0)
  }, 0)

  return (
    <div style={{
      position: 'fixed',
      right: 16,
      top: 64,
      width: 300,
      maxHeight: '70vh',
      overflow: 'auto',
      background: '#fff',
      padding: 12,
      borderRadius: 8,
      boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>Your Cart</h3>
        <button onClick={onClose}>Close</button>
      </div>

      {cart.length === 0 ? (
        <div style={{ padding: 16, color: '#666' }}>Cart is empty</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 8 }}>
          {cart.map(item => (
            <li key={item.title} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 8, borderBottom: '1px solid #eee' }}>
              <img src={item.image} alt="" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{item.title}</div>
                <div style={{ color: '#666', fontSize: 13 }}>{item.price}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
                  <button onClick={() => onChangeQty(item.title, (item.qty || 1) - 1)}>-</button>
                  <div style={{ minWidth: 18, textAlign: 'center' }}>{item.qty || 1}</div>
                  <button onClick={() => onChangeQty(item.title, (item.qty || 1) + 1)}>+</button>
                </div>
              </div>
              <button onClick={() => onRemove(item.title)} style={{ color: '#c23' }}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, alignItems: 'center' }}>
        <div style={{ fontWeight: 700 }}>Total</div>
        <div style={{ fontWeight: 700 }}>${total.toFixed(2)}</div>
      </div>
    </div>
  )
}