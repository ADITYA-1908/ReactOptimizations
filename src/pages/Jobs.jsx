import ErrorBoundary from "../components/ErrorBoundary"
import Joblist from "../components/Joblist"

const Jobs = () => {
    const jobs = [
        { id: 1, role: "Frontend Developer", YOE: 2 },
        { id: 2, role: "Backend Developer", YOE: 4 },
        { id: 3, designation: "Full Stack Developer", exprience: 6 } 
    ]

    return (
        <div className="p-10 text-center">
            <h1 className="text-3xl font-bold mb-6">Jobs Page</h1>

            <h3 className="text-2xl font-bold mb-8">Error Boundaries</h3>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                    <ErrorBoundary key={job.id}>
                        <Joblist {...job} />
                    </ErrorBoundary>
                ))}
            </div>
        </div>
    )
}

export default Jobs
