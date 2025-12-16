import { useEffect, useState } from "react";

const About = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await fetch("https://dummyjson.com/graphql", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    query: `
            query {
                users {
                  id
                  firstName
                  image
                }
              }
            }
          `,
                }),
            });

            const data = await res.json();
            setUsers(data.data.users.users);
            setLoading(false);
        } catch (error) {
            console.error("GraphQL Error:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold text-center mb-6">Users</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:scale-105 transition"
                    >
                        <img
                            src={user.image}
                            alt={user.firstName}
                            className="w-24 h-24 rounded-full mb-3"
                        />
                        <h2 className="text-lg font-semibold">
                            {user.firstName}
                        </h2>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;
