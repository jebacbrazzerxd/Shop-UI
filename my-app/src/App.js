import "./App.css";

const products = [
    {
        id: 1,
        name: "Minimal Sneakers",
        price: 89,
        image:
            "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    },
    {
        id: 2,
        name: "Leather Backpack",
        price: 129,
        image:
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    },
    {
        id: 3,
        name: "Classic Watch",
        price: 199,
        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
];

function App() {
    return (
        <div className="app">
            <header className="navbar">
                <h1>MyShop</h1>
                <nav>
                    <a href="#">Shop</a>
                    <a href="#">About</a>
                    <a href="#">Cart</a>
                </nav>
            </header>

            <main className="container">
                <h2>Featured Products</h2>

                <div className="grid">
                    {products.map((p) => (
                        <div className="card" key={p.id}>
                            <img src={p.image} alt={p.name} />
                            <div className="card-body">
                                <h3>{p.name}</h3>
                                <p>${p.price}</p>
                                <button>Add to cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default App;
