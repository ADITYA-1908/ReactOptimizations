import { lazy, Suspense } from "react"
const From = lazy(() => import('../components/Form'))
const Contact = () => {
    return (
        <div className="p-10 text-center">
            <h1 className="text-3xl font-bold">Contact Page</h1>

            {/* lazy loading components */}
            <h3 className="text-3xl font-bold">Lazy Loading From Components </h3>
            <Suspense fallback={<h1>Loading form</h1>}>
                <From />
            </Suspense>

        </div>
    )
}
export default Contact
