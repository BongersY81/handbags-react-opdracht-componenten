import './App.css'
import Button from "./components/Button.jsx";
import bag1 from "./assets/screenshots/bag_1.png"
import bag2 from "./assets/screenshots/bag_2.png"
import bag3 from "./assets/screenshots/bag_3.png"
import bag4 from "./assets/screenshots/bag_4.png"
import Product from "./components/Product.jsx"

function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button text="to the collection" disabled={false}/>
                <Button text="shop all bags" disabled={false}/>
                <Button text="pre-orders" disabled={true}/>
            </nav>
            <main>
                <Product
                    label="Best Seller"
                    image="./assets/screenshots/bag_1.png"
                    imageAlt={bag1}
                    nameOfBag="The Handy Bag"
                    price="€400,-"

                />
                <Product
                    label="Best Seller"
                    image="./assets/screenshots/bag_2.png"
                    imageAlt={bag2}
                    nameOfBag="The stylish bag"
                    price="€250,-"
                />
                <Product
                    label="New collection"
                    image="./assets/screenshots/bag_3.png"
                    imageAlt={bag3}
                    nameOfBag="The Simple bag"
                    price="€300,-"
                />
                <Product
                    label="New collection"
                    image="./assets/screenshots/bag_4.png"
                    imageAlt={bag4}
                    nameOfBag="The trendy Bag"
                    price="€150,-"
                />
            </main>

            <footer>
                <section className
            </footer>
        </>
    )
}

export default App
