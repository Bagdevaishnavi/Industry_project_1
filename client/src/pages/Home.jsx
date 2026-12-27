import React, { useEffect, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import ProductSlider from "../components/ProductSlider";
import ProductCard from "../components/ProductCard";

const Home = () => {

    const [products, setProducts] = useState([]);

    const [searchParams] = useSearchParams();

    const { category } = useParams();

    const search = searchParams.get("search") || "";

    const getProducts = async () => {

        try {

            let url = `/product?search=${encodeURIComponent(search)}`;

            const res = await axiosInstance.get(url);

            let data = res.data.data.products || [];

            // Category Filter
            if (category && category !== "all") {

                const selectedCategory = decodeURIComponent(category).toLowerCase();

                data = data.filter((item) => {

                    if (typeof item.category === "object") {

                        return item.category?.name?.toLowerCase() === selectedCategory;

                    }

                    return String(item.category).toLowerCase() === selectedCategory;

                });

            }

            setProducts(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getProducts();

    }, [search, category]);

    return (

        <>

            {!search && <ProductSlider />}

            <div className="container my-5">

                <h3
                    className="fw-bold mb-4"
                    style={{
                        fontSize: "28px"
                    }}
                >

                    {
                        search
                            ? search
                            : category && category !== "all"
                                ? decodeURIComponent(category)
                                : "Today's Deals"
                    }

                </h3>

                <div className="row">

                    {

                        products.length > 0 ?

                            products.map((product) => (

                                <div
                                    className="col-lg-3 col-md-4 col-sm-6 mb-4"
                                    key={product._id}
                                >

                                    <ProductCard product={product} />

                                </div>

                            ))

                            :

                            <div className="text-center">

                                <h4>No Products Found</h4>

                            </div>

                    }

                </div>

            </div>

        </>

    );

};

export default Home;