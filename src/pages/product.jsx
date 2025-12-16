import axios from "axios"
import { useEffect, useState } from "react"

const About = () => {
    const [products, setProducts] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [search, setSearch] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")

    const itemsPerPage = 4

    // Fetch products
    const fetchProducts = async () => {
        try {
            const res = await axios.get("https://fakestoreapi.com/products")
            setProducts(res.data)
        } catch (error) {
            console.log("Error fetching products", error)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    //  Debounce logic
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search)
            setCurrentPage(1) // reset page on search
        }, 500)

        return () => clearTimeout(timer)
    }, [search])

    //  Filter products
    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

    //  Pagination logic
    const lastIndex = currentPage * itemsPerPage
    const firstIndex = lastIndex - itemsPerPage
    const currentProducts = filteredProducts.slice(firstIndex, lastIndex)

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10">
            <h1 className="text-3xl font-bold text-center mb-6">
                Products
            </h1>

            {/*  Search Box */}
            <div className="flex justify-center mb-8">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-md px-4 py-2 border rounded-lg shadow-sm
                     focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            {/* Products Grid */}
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {currentProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            className="h-40 object-contain mb-4"
                        />

                        <h2 className="text-sm font-bold mb-2 line-clamp-2">
                            {product.title}
                        </h2>

                        <p className="text-blue-600 font-bold mb-2">
                            ₹ {product.price}
                        </p>

                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            {product.category}
                        </span>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {filteredProducts.length > 0 && (
                <div className="flex justify-center items-center gap-4 mt-10">
                    <button
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
                    >
                        Previous
                    </button>

                    <span className="font-semibold">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
                    >
                        Next
                    </button>
                </div>
            )}

            {/* No results */}
            {filteredProducts.length === 0 && (
                <p className="text-center text-gray-500 mt-10">
                    No products found
                </p>
            )}
        </div>
    )
}

export default About
