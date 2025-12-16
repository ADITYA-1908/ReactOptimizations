import { useState } from "react"

export default function Home() {
    const list = Array.from({ length: 100000 }, (_, index) => index + 1)

    const height = 400
    const width = 300
    const itemHeight = 35

    const [indices, setIndices] = useState([
        0,
        Math.floor(height / itemHeight),
    ])

    const handleScroll = (e) => {
        const { scrollTop } = e.target
        const start = Math.floor(scrollTop / itemHeight)
        const end = start + Math.floor(height / itemHeight)
        setIndices([start, end])
    }

    const visibleList = list.slice(indices[0], indices[1] + 1)

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <h1 className="text-2xl font-bold mb-4">Virtualization</h1>

            <div
                onScroll={handleScroll}
                style={{ height, width }}
                className="overflow-auto bg-gray-400 rounded-lg shadow-lg border border-gray-500"
            >
                <div
                    style={{ height: list.length * itemHeight }}
                    className="relative"
                >
                    {visibleList.map((item, index) => (
                        <div
                            key={item}
                            style={{
                                height: itemHeight,
                                top: (indices[0] + index) * itemHeight,
                            }}
                            className="absolute left-0 w-full flex items-center justify-center
                         bg-orange-500 text-white font-semibold
                         border-t-4 border-gray-400"
                        >
                            Item {item}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
