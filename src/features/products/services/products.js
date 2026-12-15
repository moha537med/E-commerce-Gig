

import axiosInstance from "../../../api/axiosInstance"

export const getAllProducts = async (params) => {
    const res = await axiosInstance.get("/products" , {params});
    console.log(res.data)
    return res.data
}

export const getProductData = async (id) => {
    const res = await axiosInstance.get(`/products/${id}`);
    console.log(res.data)
    return res.data
}


