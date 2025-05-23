import axiosInstance from "../../../services/axios"




const categoryService = {
    createCategory : async (name) => {
      let response = await axiosInstance.post('/category/create' , {name})
       
      return response.data
    }
}

export default categoryService ;