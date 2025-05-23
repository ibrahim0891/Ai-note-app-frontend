import { Button, Menu, MenuHandler, MenuItem, MenuList, Option, Select, Typography } from "@material-tailwind/react";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import noteService from "../services/noteServices";
import { Note } from "@phosphor-icons/react";
import CategorySelector from "../components/categorySelector";
import useCategory from "../hooks/useCategory";

 

export const LeftSide = ({ setSelectNoteId, selectedNoteId, setIsCreatingNewNote }) => {
    const [activeTab, setActiveTab] = useState("Default");
    const [categoryId, setCategoryId] = useState(null);

    const categoryObjectsList = useCategory() 
    useEffect(() => {
        if (categoryObjectsList && categoryObjectsList.length > 0) {
            //Set the first category as selected category on startup 
            setCategoryId(categoryObjectsList[0]._id);
        }
    }, [categoryObjectsList]);

    const notesQuery = useQuery({
        queryKey: ["notes", categoryId],
        queryFn: () => noteService.getAllNotesByCategory(categoryId),
        enabled: !!categoryId
    });
    useEffect(() => {
        if (notesQuery.data && notesQuery.data.length > 0) {
            setSelectNoteId(notesQuery.data[0]._id);
        }
    }, [categoryId, notesQuery.data]);

    return (
        <div className=' w-1/3 m-4'>
            <div className='flex gap-2 items-center justify-between p-2'>
                <div className="w-24">
                    <CategorySelector categoryId={categoryId}   setCategoryId={setCategoryId}/>
                </div>
                <div>
                    <Button variant='gradient' className='' onClick={()=> setIsCreatingNewNote(true)}>
                        New Note
                    </Button>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                {notesQuery.data?.length === 0 ? (
                    <div className="text-gray-500">No notes found</div>
                ) : (
                    notesQuery.data?.map(note => (
                        <div key={note._id}  >
                            <div className={`flex gap-2 items-start p-3 mb-3 border-b-2 ${note._id === selectedNoteId ? 'bg-blue-50' : ''}`}>
                                <Note size={32} />
                                <div
                                    onClick={() => setSelectNoteId(note._id)}
                                    className='cursor-pointer'
                                >
                                    <Typography variant="h5" className="capitalize">{note.title} </Typography>
                                    {/* show createdAt  */}
                                    <Typography variant="small" className="text-gray-500">
                                        {new Date(note.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })}
                                    </Typography>

                                    <Typography variant="small" className="text-gray-500">
                                        {note.content.slice(0, 50) + '...'}
                                    </Typography>
                                </div>
                            </div>
                        </div>                    
                        ))
                )}
            </div>
        </div>
    )
}