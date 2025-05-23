import { Button, Chip, Drawer, Input, Navbar, Spinner, Textarea, Typography } from "@material-tailwind/react";
import { CaretLeft, DotsThreeVertical } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CategorySelector from "../components/categorySelector";
import useCategory from "../hooks/useCategory";
import noteService from "../services/noteServices";



const CreateNote = () => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [category, setCategory] = useState('')
    const categoryObjectsList = useCategory()

    const [drawerOpen, setDrawerOpen] = useState(false)
    const [showLoader, setShowLoader] = useState(false)

    const [prompt, setPrompt] = useState('')

    const [error, setError] = useState(null)

    const navigate = useNavigate()

    useEffect(() => {
        if (categoryObjectsList && categoryObjectsList.length > 0) {
            //Set the first category as selected category on startup 
            setCategory(categoryObjectsList[0]._id);
        }
    }, [categoryObjectsList]);

    let getAiResponse = async (prompt) => {
        if (!prompt || prompt.trim() === '') {
            setError('Please provide prompt!')
            closeErrorChip()
            return;
        }

        setShowLoader(true)

        try {
            let response = await noteService.getAiResponse(prompt)
            if (response && response.title && response.content) {
                setTitle(response.title);
                setContent(response.content);
            }
        } catch (error) {
            setError('Error while getting Ai response. Check your internet connection.')
            closeErrorChip()
        } finally {
            setShowLoader(false);
            setDrawerOpen(false);
        }
    }

    let createNote = () => {
        let note = {
            title,
            content,
            categoryId: category,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        }
        console.log(note);
        setShowLoader(true);
        noteService
            .createNote(note)
            .then((res) => {
                setShowLoader(false);
                alert("Note created successfully");
                navigate("/note/" + res._id);
            })
            .catch((err) => {
                setShowLoader(false);
                setError('Failed to create note. ')
                closeErrorChip()
            }
            );
    }

    let closeErrorChip = () => {
        setTimeout(() => {
            setError(false)
        }, 2000);
    }


    return (
        <div className="flex-1">
            <Navbar className="text-black flex px-6 py-4 items-center justify-between ">
                <Link to={'/'}>
                    <CaretLeft size={24}> </CaretLeft>
                </Link>

                <Typography variant="h5">
                    Create new note
                </Typography>
                <div>
                    <DotsThreeVertical size={24}> </DotsThreeVertical>
                </div>
            </Navbar>

            <form className="p-6 text-justify space-y-6">
                <div className="  flex gap-6 ">
                    <Input type="text" label="Title" className="w-1/2" defaultValue={title} onChange={(e) => setTitle(e.target.value)} />
                    <Button size="small" className="w-1/2" onClick={() => setDrawerOpen(!drawerOpen)}> Use AI </Button>
                </div>
                <CategorySelector categoryId={category} fieldTitle={"Select title"} setCategoryId={setCategory} />
                <Textarea defaultValue={content} onChange={(e) => setContent(e.target.value)} label="Write Your Note" className="h-96" />
                <div className="flex gap-6">
                    <Button className='w-full' variant="outlined" onClick={() => { setShowLoader(false); navigate('/') }}> Cancel </Button>
                    <Button className='w-full' variant="gradient" onClick={() => createNote()}> {showLoader ? <Spinner></Spinner> : "Save"} </Button>
                </div>
            </form>



            <Drawer placement="bottom" open={drawerOpen} className="rounded-t-3xl  p-6 space-y-3 " size={'350px'}>
                <Typography variant="h3" className=""> Make notes faster with Ai!</Typography>
                <Textarea
                    label='Make a note about...'
                    cols={30}
                    // placeholder='Make a note about...'
                    onChange={(e) => setPrompt(e.target.value)}
                />
                <div className='flex gap-6 items-center'>
                    <Button className="w-full block" onClick={() => { setDrawerOpen(false); getAiResponse() }} variant="outlined"> Cancel </Button>
                    <Button className="w-full block" onClick={() => getAiResponse(prompt)}> {showLoader ? <span className="flex items-center justify-center gap-4"> <Spinner ></Spinner>  </span> : "Let's go! "} </Button>
                </div>
                <Typography variant="small" className="text-center text-[12px] text-gray-700"> This application use Google Gemini. This can make mistake.</Typography>
            </Drawer>

             <Chip value={error} className="text-center z-[500] backdrop-opacity-65 fixed bottom-10 left-1/2 -translate-x-1/2"  open={error}></Chip>  
        </div>
    )
}

export default CreateNote;