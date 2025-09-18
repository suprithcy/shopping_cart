import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Products() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Laptop", price: 50000, image: "https://images.pexels.com/photos/18105/pexels-photo.jpg" },
    { id: 2, name: "Headphones", price: 2000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPM1nslsrLVb_ecgSHSiFGDkTjjzWMI9jYfw&s/150" },
    { id: 3, name: "Smartphone", price: 30000, image: "https://images.hindustantimes.com/tech/htmobile4/nothing-phone-1-5g/colors/black/nothing-phone-1-5g-black-3.jpg?width=263&height=263/150" },
    { id: 4, name: "Keyboard", price: 1500, image: "https://kreo-tech.com/cdn/shop/files/614w7EhuziL._SL1200.png?v=1753673187&width=700/150" },
    { id: 5, name: "Earbuds", price: 3003, image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQLH3?wid=2000&hei=2000&fmt=jpeg&qlt=90" },
    { id: 6, name: "Shoes", price: 2500, image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
    { id: 7, name: "Charger", price: 1200, image: "https://m.media-amazon.com/images/I/61j17F2D7eL._AC_SL1500_.jpg/150" },
    { id: 8, name: "Laptop Bag", price: 1800, image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
    { id: 9, name: "Water Bottle", price: 600, image: "https://images.pexels.com/photos/104827/cosmos-flower-blossom-bloom-104827.jpeg/150" },
    { id: 10, name: "Smartwatch", price: 7000, image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg" },


  ];

  const Logout = () => {
    localStorage.removeItem("login-user");
    navigate("/", { replace: true });
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = () => {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    return filtered.length > 0 ? filtered : products;
  };

  return (
    <div>
      <div style={{ display: "flex",gap:"10px", padding: "10px" }}>
        <h2>Products List</h2>

      </div>
      <div style={{ display: "flex", alignItems:"right",justifyContent:"right",padding:"10px",position:"relative"}}>
          Cart {cart.length > 0 && <span style={{ color: "red" }}>{cart.length}</span>}
        </div>

<div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px",}}>
        <input style={{display:"block",margin:"0 auto",padding:"0px 10px",borderRadius:"10px",border:"2px solid blask",width:"200px",textAlign:"center"}} type="text" placeholder="Search Products..." value={search} onChange={event=> setSearch(event.target.value)} 
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        {filteredProducts().map(item => (
          <div key={item.id} style={{ border: "1px solid grey", padding: "10px", textAlign: "center", borderRadius:"3px"}}>
            <img src={item.image} alt={item.name} width="100" />
            <p>{item.name}</p>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add</button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={Logout}>Logout</button>
      </div>
    </div>
  );
}

export default Products;
