import { useState, useMemo } from "react";

const products = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Fridge", price: 10000 },
  { id: 3, name: "AC", price: 30000 },
];

function ProductDashboard() {
  const [cart, setCart] = useState(new Set());

  const toggleCart = (id) => {
    setCart((prevCart) => {
      const updatedCart = new Set(prevCart);

      if (updatedCart.has(id)) {
        updatedCart.delete(id);
      } else {
        updatedCart.add(id);
      }

      return updatedCart;
    });
  };

  const total = useMemo(() => {
    return products.reduce((sum, product) => {
      return cart.has(product.id) ? sum + product.price : sum;
    }, 0);
  }, [cart]);

  return (
    <div>
      <h1>Product Dashboard</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>
                <button onClick={() => toggleCart(product.id)}>
                  {cart.has(product.id) ? "Remove from Cart" : "Add to Cart"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Total: {total}</h2>
    </div>
  );
}

export default ProductDashboard;
