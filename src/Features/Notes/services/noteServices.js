import axiosInstance from "../../../services/axios";



const noteService = {
    getAllCategories: async () => {
        const response = await axiosInstance.get("/category/get");
        return response.data.data
    },
    getAllNotesByCategory: async (categoryId) => {
        const response = await axiosInstance.get(`/note/getNotesByCategory/${categoryId}`);
        return response.data.data;
    },
    getNoteById: async (noteId) => {
        const response = await axiosInstance.get(`/note/get/${noteId}`);
        return response.data.data;
    },
    updateNote: async (editedNote) => {
        const response = await axiosInstance.put(`/note/update`, editedNote)
        return response.data
    },
    getAll: async () => {
        const response = await axiosInstance.get('/note/getAll')
        return response.data.data
    },
    getAiResponse: async (prompt) => {
        const response = await axiosInstance.post('/note/createByAI', {
            prompt: prompt
        })
        return response.data.data
    }, 
    createNote: async (note) => {
        const response = await axiosInstance.post("/note/create", note);
        return response.data.data
    },
}
export default noteService;

