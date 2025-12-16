
const Joblist = ({ role, YOE }) => {
    if (!role || !YOE) {
        throw new Error("Joblist props are invalid")
    }
    return (
        <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6">

            <h2 className="text-xl font-bold text-gray-800 mb-2">
                {role}
            </h2>

            <p className="text-sm text-gray-600 mb-4">
                Experience Required
            </p>

            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                {YOE} Years
            </div>

        </div>
    )
}
export default Joblist
