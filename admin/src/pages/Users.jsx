import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../api/axiosInstance";

const Users = () => {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    const getUsers = async () => {

        try {

            const res = await axiosInstance.get("/admin/users");

            setUsers(res.data.data.users);

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to load users"

            );

        }

    };

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(

            "Delete this user?"

        );

        if (!confirmDelete) return;

        try {

            const res = await axiosInstance.delete(

                `/admin/users/${id}`

            );

            toast.success(res.data.message);

            getUsers();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };

    // Added: previously only a hard delete existed — this calls the
    // new toggle endpoint so admins can suspend accounts without
    // permanently losing the user's data.
    const toggleBlock = async (id) => {

        try {

            const res = await axiosInstance.put(`/admin/users/${id}/block`);

            toast.success(res.data.message);

            getUsers();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Action failed"

            );

        }

    };

    useEffect(() => {

        getUsers();

    }, []);

    const filteredUsers = users.filter((user) => {

        return (

            user.name

                .toLowerCase()

                .includes(search.toLowerCase())

            ||

            user.email

                .toLowerCase()

                .includes(search.toLowerCase())

        );

    });

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Users

                </h2>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-white">

                    <div className="row">

                        <div className="col-md-5">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search by Name or Email..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Name</th>

                                    <th>Email</th>

                                    <th>Phone</th>

                                    <th>Role</th>

                                    <th>Status</th>

                                    <th>Created</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>
                            {

                                filteredUsers.length > 0 ?

                                    filteredUsers.map((user) => (

                                        <tr key={user._id}>

                                            <td>

                                                {user.name}

                                            </td>

                                            <td>

                                                {user.email}

                                            </td>

                                            <td>

                                                {user.phone}

                                            </td>

                                            <td>

                                                <span

                                                    className={`badge ${

                                                        user.role === "admin"

                                                            ? "bg-danger"

                                                            : user.role === "subadmin"

                                                            ? "bg-warning text-dark"

                                                            : "bg-primary"

                                                    }`}

                                                >

                                                    {user.role}

                                                </span>

                                            </td>

                                            <td>

                                                <span

                                                    className={`badge ${

                                                        user.isBlocked

                                                            ? "bg-danger"

                                                            : "bg-success"

                                                    }`}

                                                >

                                                    {

                                                        user.isBlocked

                                                            ? "Blocked"

                                                            : "Active"

                                                    }

                                                </span>

                                            </td>

                                            <td>

                                                {

                                                    new Date(

                                                        user.createdAt

                                                    ).toLocaleDateString()

                                                }

                                            </td>

                                            <td className="d-flex gap-2">

                                                <button
                                                    className={`btn btn-sm ${user.isBlocked ? "btn-success" : "btn-warning"}`}
                                                    disabled={user.role === "admin"}
                                                    onClick={() => toggleBlock(user._id)}
                                                >
                                                    {user.isBlocked ? "Unblock" : "Block"}
                                                </button>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        deleteUser(user._id)

                                                    }

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    (

                                        <tr>

                                            <td

                                                colSpan="7"

                                                className="text-center py-4"

                                            >

                                                No Users Found

                                            </td>

                                        </tr>

                                    )

                            }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Users;
