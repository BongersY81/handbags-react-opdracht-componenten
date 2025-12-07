import './App.css'
import Button from "./components/Button.jsx";
import bag1 from "./assets/screenshots/bag_1.png"
import bag2 from "./assets/screenshots/bag_2.png"
import bag3 from "./assets/screenshots/bag_3.png"
import bag4 from "./assets/screenshots/bag_4.png"
import Product from "./components/Product.jsx"
import brandLogo from "./assets/screenshots/brand.png"
import designers from "./assets/screenshots/our_story.png"
import Tile from "./components/Tile.jsx"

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
                    image={bag1}
                    imageAlt={bag1}
                    nameOfBag="The Handy Bag"
                    price="€400,-"
                />
                <Product
                    label="Best Seller"
                    image={bag2}
                    imageAlt={bag2}
                    nameOfBag="The stylish bag"
                    price="€250,-"
                />
                <Product
                    label="New collection"
                    image={bag3}
                    imageAlt={bag3}
                    nameOfBag="The Simple bag"
                    price="€300,-"
                />
                <Product
                    label="New collection"
                    image={bag4}
                    imageAlt={bag4}
                    nameOfBag="The trendy Bag"
                    price="€150,-"
                />
            </main>

            <footer>
                <Tile
                    title="The Brand"
                    text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim
                    excepturi, fuga pariatur praesentium quia sequi similique sunt.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim excepturi, fuga
                    pariatur praesentium quia sequi similique sunt."
                    />
                <Tile
                    image={brandLogo}
                    imageAlt="Brand-Logo"
                    />
                <Tile
                    image={designers}
                    imageAlt="our designers"
                    />
                <Tile
                    title="Our Story"
                    text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim
                    excepturi, fuga
                    pariatur praesentium quia sequi similique sunt.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim excepturi, fuga
                    pariatur praesentium quia sequi similique sunt."

                    />


            </footer>
        </>
    )
}

export default App
