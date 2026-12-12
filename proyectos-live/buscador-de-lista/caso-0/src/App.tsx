import type { Product } from "./types";

import { useEffect, useState } from "react";

import api from "./api";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    //console.log({ query });
    api.search(query).then(setProducts);
  }, [query]);

  return (
    <main>
      <h1>Tienda digitaloncy</h1>
      <input
        name="text"
        placeholder="tv"
        type="text"
        onChange={(e) => setQuery(e.target.value)}
      />
      {products.length === 0 && query.length === 0 ? (
        <p>Cargando...</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id} className={product.price <= 100 ? "sale" : ""}>
              <h4>{product.title}</h4>
              <p>{product.description}</p>
              <span>$ {product.price}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
