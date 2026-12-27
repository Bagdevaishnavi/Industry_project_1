import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Address = () => {

    const [addresses, setAddresses] = useState([]);

    useEffect(() => {

        const data = localStorage.getItem("addresses");

        if (data) {

            setAddresses(JSON.parse(data));

        }

    }, []);

    const handleDelete = (index) => {

        const confirmDelete = window.confirm(

            "Delete this address?"

        );

        if (!confirmDelete) return;

        const updatedAddresses = addresses.filter(

            (_, i) => i !== index

        );

        setAddresses(updatedAddresses);

        localStorage.setItem(

            "addresses",

            JSON.stringify(updatedAddresses)

        );

        toast.success("Address Deleted Successfully");

    };

    return (

        <div className="container py-5">

            <div className="card shadow border-0">

                <div
                    className="card-header text-white d-flex justify-content-between align-items-center"
                    style={{
                        background: "#131921"
                    }}
                >

                    <h3 className="mb-0">

                        Manage Address

                    </h3>

                    <Link
                        to="/add-address"
                        className="btn btn-warning fw-bold"
                    >

                        + Add Address

                    </Link>

                </div>

                <div className="card-body">

                    {

                        addresses.length === 0 ?

                            (

                                <div className="text-center py-5">

                                    <h5>

                                        No Address Found

                                    </h5>

                                    <p>

                                        Add your first delivery address.

                                    </p>

                                </div>

                            )

                            :

                            addresses.map((item, index) => (

                                <div
                                    key={index}
                                    className="border rounded p-3 mb-3"
                                >

                                    <h5>

                                        {item.fullName}

                                    </h5>

                                    <p className="mb-1">

                                        <strong>Phone : </strong>

                                        {item.phone}

                                    </p>

                                    <p className="mb-1">

                                        <strong>Address : </strong>

                                        {item.address}

                                    </p>

                                    <p>

                                        <strong>Location : </strong>

                                        {item.city},

                                        {" "}

                                        {item.state}

                                        {" - "}

                                        {item.pincode}

                                    </p>

                                    <Link
                                        to={`/edit-address/${index}`}
                                        className="btn btn-primary btn-sm me-2"
                                    >

                                        Edit

                                    </Link>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(index)}
                                    >

                                        Delete

                                    </button>

                                </div>

                            ))

                    }

                </div>

            </div>

        </div>

    );

};

export default Address;