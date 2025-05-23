import axios from "axios";
import { config } from "../config";
 

const base_url =  config.base_url;
const axiosInstance = axios.create({
    baseURL: base_url,
    withCredentials: true,
});

export default axiosInstance;