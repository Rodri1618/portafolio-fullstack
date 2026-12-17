import { useState } from 'react';
import { format } from 'date-fns';
import { es as dateFnsEs } from 'date-fns/locale';

export const INITIAL_POS_PRODUCTS = [
  {
    id: 'polera',
    name: 'Polera Boxy',
    price: 89,
    stock: 9,
    image: '/solutions/product-hoodie.webp'
  },
  {
    id: 'perfume',
    name: 'Perfume Ámbar',
    price: 115,
    stock: 6,
    image: '/solutions/product-perfume.webp'
  },
  {
    id: 'zapatilla',
    name: 'Zapatilla Urbana',
    price: 159,
    stock: 5,
    image: '/solutions/product-sneakers.webp'
  }
];

export const DISPATCH_CYCLE = ['Por empacar', 'En ruta', 'Entregado'];

export const INITIAL_POS_SALES = [
  { id: '1041', time: '11:20', method: 'Yape', dest: 'Lima · Surco', status: 'En ruta', total: 214 },
  { id: '1040', time: '10:45', method: 'Plin', dest: 'Shalom · Arequipa', status: 'Por empacar', total: 174 },
  { id: '1039', time: '09:50', method: 'Efectivo', dest: 'Recojo tienda', status: 'Entregado', total: 159 }
];

export const INITIAL_POS_CART = { polera: 1, perfume: 1, zapatilla: 0 };

/**
 * Minimalist state hook for the Peruvian Emprendedores boutique & Yape checkout simulator.
 */
export function useEmprendedoresPos() {
  const [products, setProducts] = useState(INITIAL_POS_PRODUCTS);
  const [cart, setCart] = useState(INITIAL_POS_CART);
  const [shipping, setShipping] = useState('lima'); // 'pickup' | 'lima' | 'shalom'
  const [payMethod, setPayMethod] = useState('Yape'); // 'Yape' | 'Plin'
  const [orderSeq, setOrderSeq] = useState(1042);
  const [sales, setSales] = useState(INITIAL_POS_SALES);
  const [todayLabel] = useState(() => format(new Date(), 'd MMM', { locale: dateFnsEs }));

  const itemsCount = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const subtotal = products.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0);
  const shippingFee = itemsCount === 0 ? 0 : shipping === 'lima' ? 10 : shipping === 'shalom' ? 15 : 0;
  const total = subtotal + shippingFee;

  const shippingLabel =
    shipping === 'pickup'
      ? 'Recojo tienda'
      : shipping === 'lima'
      ? 'Delivery Lima'
      : 'Agencia Shalom';

  const updateQty = (prodId, delta) => {
    const product = products.find((p) => p.id === prodId);
    if (!product) return;
    setCart((prev) => ({
      ...prev,
      [prodId]: Math.max(0, Math.min(product.stock, (prev[prodId] || 0) + delta))
    }));
  };

  const cycleLatestDispatch = (saleId) => {
    let nextStatus = '';
    setSales((prev) =>
      prev.map((s) => {
        if (s.id !== saleId) return s;
        nextStatus = DISPATCH_CYCLE[(DISPATCH_CYCLE.indexOf(s.status) + 1) % DISPATCH_CYCLE.length];
        return { ...s, status: nextStatus };
      })
    );
    return nextStatus;
  };

  const confirmSale = () => {
    if (itemsCount === 0 || total <= 0) return null;
    const confirmedId = String(orderSeq);
    const nowTime = format(new Date(), 'HH:mm');

    setProducts((prev) =>
      prev.map((p) => {
        const bought = cart[p.id] || 0;
        return bought > 0 ? { ...p, stock: Math.max(0, p.stock - bought) } : p;
      })
    );

    setSales((prev) => [
      {
        id: confirmedId,
        time: nowTime,
        method: payMethod,
        dest: shippingLabel,
        status: shipping === 'pickup' ? 'En ruta' : 'Por empacar',
        total
      },
      ...prev
    ]);

    setCart({ polera: 0, perfume: 0, zapatilla: 0 });
    setOrderSeq((n) => n + 1);

    return { orderId: confirmedId, total, method: payMethod, dest: shippingLabel };
  };

  const sidebarSummary =
    itemsCount > 0
      ? `${itemsCount} en bolsa · S/ ${total}`
      : `${sales.length} pedidos · S/ ${sales.reduce((s, r) => s + r.total, 0)}`;

  return {
    products,
    cart,
    shipping,
    setShipping,
    shippingLabel,
    shippingFee,
    payMethod,
    setPayMethod,
    orderSeq,
    sales,
    todayLabel,
    itemsCount,
    subtotal,
    total,
    updateQty,
    cycleLatestDispatch,
    confirmSale,
    sidebarSummary
  };
}
