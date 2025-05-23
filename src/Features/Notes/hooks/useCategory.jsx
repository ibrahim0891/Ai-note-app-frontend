import { useQuery } from "@tanstack/react-query"
import noteService from "../services/noteServices"; 
 
const useCategory = () => {
    const categoryQuery = useQuery({
        queryKey: ["categories"],
        queryFn: () => noteService.getAllCategories(), 
    })
    return categoryQuery.data
}

export default useCategory;