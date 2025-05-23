import { Button, Input, Navbar, Textarea, Typography } from "@material-tailwind/react";
import { CaretLeft, DotsThreeVertical } from "@phosphor-icons/react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import SubpageNavBar from "../components/subPageNavbar";
import CategorySelector from "../components/categorySelector";
import { useEffect, useState } from "react";
import useCategory from "../hooks/useCategory";
import noteService from "../services/noteServices";



const EditNote = () => {
    let navigate = useNavigate()
    const { state } = useLocation()
    const { id } = useParams()
    const categoryObjectsList = useCategory()

    const [categoryId, setCategoryId] = useState(state.categoryId._id);
    const [title, setTitle] = useState(state.title);
    const [content, setContent] = useState(state.content);

    console.log(title);
    useEffect(() => {
        if (categoryObjectsList && categoryObjectsList.length > 0) {
            //Set the first category as selected category on startup 
            setCategoryId(state.categoryId._id);
        }
    }, [categoryObjectsList]);

    let actionButtonProps = {
        label: 'Save',
        action: async () => {
            await noteService.updateNote({
                title, content, categoryId, updatedAt: Date.now() , noteId : id 
            })
            navigate('/note/' + id)

        }
    }

    return (
        <>
            <SubpageNavBar pageTitle={'Edit note'} actionButtonProps={actionButtonProps}></SubpageNavBar>
            <div className="px-6 py-6 space-y-4 text-justify">
                <Input label="Title" defaultValue={state.title} onChange={(e) => setTitle(e.target.value)} ></Input>
                <CategorySelector fieldTitle={"Edit Category"} categoryId={categoryId} setCategoryId={setCategoryId}  ></CategorySelector>
                <Textarea className="h-screen " label="Content" defaultValue={state.content} onChange={(e) => setContent(e.target.value)} />
            </div>
        </>
    )
}

export default EditNote;