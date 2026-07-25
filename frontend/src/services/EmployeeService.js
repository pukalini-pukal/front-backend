import axios from "axios";

const BASE_URL = "http://localhost:5000/employee-api";

export const getAllEmployees = async () =>{
    return await axios.get(`${BASE_URL}/findall`);
    };
    export const addEmployee = async(employee) =>{
        return await axios.post(`${BASE_URL}/save1`,employee);
    };

    export const updateEmployee = async (employee) =>{
        return await axios.post(`${BASE_URL}/update`,employee);
    };

    export const deleteEmployee = async (id) => {
        return await axios.post(`${BASE_URL}/delete`,{
            _id:id
        });
    };
