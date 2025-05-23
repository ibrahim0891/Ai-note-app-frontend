import { use, useEffect, useState } from "react";
import { LeftSide } from "./LeftSide";
import { RightSide } from "./RightSide";
import CategorySelector from "../components/categorySelector";
import { CheckSquare, Note, Plus } from "@phosphor-icons/react";
import { Button, Card, Chip, Drawer, Input, Typography, useSelect, useTabs } from "@material-tailwind/react";
import { useQuery } from "@tanstack/react-query";
import noteService from "../services/noteServices";
import { Link } from "react-router-dom";
import useCategory from "../hooks/useCategory";
import formatDate from "../../../utils/formateDate";
import categoryService from "../services/categoryService";



const Home = () => {
    const [selectedNoteId, setSelectedNoteId] = useState(null);
    const [isCreatingNewNote, setIsCreatingNewNote] = useState(false)

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const [newCategoryInput, setNewCategoryInput] = useState('')

    const [message, setMessage] = useState(null)
    const [isChipOpen, setIsChipOpen] = useState(false)

    const categoryObjectsList = useCategory()
    const [categoryId, setCategoryId] = useState()


    useEffect(() => {
        if (categoryObjectsList && categoryObjectsList.length > 0) {
            //Set the first category as selected category on startup 
            setCategoryId(categoryObjectsList[0]._id);
        }
    }, [categoryObjectsList]);

    const allNoteQuery = useQuery({
        queryKey: ['All notes'],
        queryFn: () => noteService.getAll()
    })

    const noteQuery = useQuery({
        queryKey: [categoryId],
        queryFn: () => noteService.getAllNotesByCategory(categoryId)
    })

    let saveCategory = async (name) => {
        try {
            let response = await categoryService.createCategory(name)
            categoryObjectsList.push(response.data)
            setIsDrawerOpen(false)
            setIsChipOpen(true)
            setMessage('New category created')
            closeChip()
        } catch (error) {
            console.log(error.response.data);
            setIsDrawerOpen(false)
            setIsChipOpen(true)
            setMessage(error.response.data.message)
            closeChip()
        }
    }

    let closeChip = () => {
        setTimeout(() => {
            setMessage(false)
            setIsChipOpen(false)
        }, 2500);
    }


    return <div className='flex flex-1 flex-col w-full px-6'>
        <div className=" hidden lg:flex">
            <LeftSide setSelectNoteId={setSelectedNoteId} selectedNoteId={selectedNoteId} setIsCreatingNewNote={setIsCreatingNewNote} />
            <RightSide selectedNoteId={selectedNoteId} isCreatingNewNote={isCreatingNewNote} setIsCreatingNewNote={setIsCreatingNewNote} />
        </div>
        
        <div className="flex flex-1 flex-col lg:hidden">
            <div className="flex w-full  justify-between">
                <CategorySelector categoryId={categoryId} defaultIndex={0} setCategoryId={setCategoryId} ></CategorySelector>
                <Plus size={32} onClick={() => setIsDrawerOpen(true)}></Plus>
                <Drawer open={isDrawerOpen} placement="bottom" className="rounded-t-3xl  p-6 space-y-3 " >
                    <Typography variant="h2"> Add new category</Typography>
                    <Input type="text" label="Enter category name" onChange={(e) => setNewCategoryInput(e.target.value)} />
                    <div className="flex items-center gap-4">
                        <Button variant="outlined" size='md' onClick={() => setIsDrawerOpen(false)}> Cancel </Button>
                        <Button variant="gradient" size='md' onClick={() => saveCategory(newCategoryInput)}> Save </Button>
                    </div>
                </Drawer>
            </div>

            <Card className=" border mt-6 p-6 pt-2 shadow mb-6 flex-1">
                {noteQuery.data?.length == 0 ? "No notes found." :
                    (
                        noteQuery.data?.map((note, index) => <div className="flex border-b border-gray-300 py-4 " key={index}>
                            {/* <Note size={32}></Note> */}
                            <Link to={'/note/' + note._id}>
                                <Typography variant="h5" className="capitalize">
                                    {note.title}
                                </Typography>
                                <Typography variant="paragraph" className="text-blue-gray-700">  {note.content.slice(0, 40) + '...'}</Typography>
                                <Typography variant="small" className="text-gray-500 flex  items-baseline gap-2">
                                    <Note weight="fill"></Note> {formatDate(note.createdAt)} - {note.categoryId.name}
                                </Typography>
                            </Link>
                        </div>)
                    )
                }
            </Card>

            <Link to={'/create'} className="fixed bottom-32 right-6 bg-white shadow-lg text-black p-3 rounded-full border-blue-gray-700 border">
                <Plus size={24}></Plus>
            </Link>

            

            <Chip value={message} className="text-center z-[500] backdrop-opacity-65 fixed bottom-10 left-1/2 -translate-x-1/2" open={isChipOpen}></Chip>

        </div>
    </div>


    // </div> 
};
export default Home;
