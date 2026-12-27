import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddAddress = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const {

            fullName,
            phone,
            address,
            city,
            state,
            pincode

        } = formData;

        if (

            !fullName ||
            !phone ||
            !address ||
            !city ||
            !state ||
            !pincode

        ) {

            return toast.error("All fields are required");

        }

        const oldAddresses = JSON.parse(

            localStorage.getItem("addresses")

        ) || [];

        oldAddresses.push(formData);

        localStorage.setItem(

            "addresses",

            JSON.stringify(oldAddresses)

        );

        toast.success("Address Added Successfully");

        navigate("/address");

    };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow">

                        <div
                            className="card-header text-white"
                            style={{ background: "#131921" }}
                        >

                            <h3 className="mb-0">

                                Add New Address

                            </h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">

                                            Full Name

                                        </label>

                                        <input

                                            type="text"

                                            className="form-control"

                                            name="fullName"

                                            value={formData.fullName}

                                            onChange={handleChange}

                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">

                                            Phone Number

                                        </label>

                                        <input

                                            type="text"

                                            className="form-control"

                                            name="phone"

                                            value={formData.phone}

                                            onChange={handleChange}

                                        />

                                    </div>

                                    <div className="col-12 mb-3">

                                        <label className="form-label">

                                            Address

                                        </label>

                                        <textarea

                                            className="form-control"

                                            rows="3"

                                            name="address"

                                            value={formData.address}

                                            onChange={handleChange}

                                        />

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <label className="form-label">

                                            City

                                        </label>

                                        <input

                                            type="text"

                                            className="form-control"

                                            name="city"

                                            value={formData.city}

                                            onChange={handleChange}

                                        />

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <label className="form-label">

                                            State

                                        </label>

                                        <input

                                            type="text"

                                            className="form-control"

                                            name="state"

                                            value={formData.state}

                                            onChange={handleChange}

                                        />

                                    </div>

                                    <div className="col-md-4 mb-4">

                                        <label className="form-label">

                                            Pincode

                                        </label>

                                        <input

                                            type="text"

                                            className="form-control"

                                            name="pincode"

                                            value={formData.pincode}

                                            onChange={handleChange}

                                        />

                                    </div>

                                </div>

                                <button

                                    type="submit"

                                    className="btn btn-warning fw-bold"

                                >

                                    Save Address

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default AddAddress;