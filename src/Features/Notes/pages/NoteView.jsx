import { Button, Menu, MenuHandler, MenuItem, MenuList, Navbar, Typography } from "@material-tailwind/react";
import { CaretLeft, DotsThreeVertical } from "@phosphor-icons/react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import SubpageNavBar from "../components/subPageNavbar";
import { useQuery } from "@tanstack/react-query";
import noteService from "../services/noteServices";
import { NoteViewer } from "../components/noteViewer";
import formatDate from "../../../utils/formateDate";



const NoteView = () => {

    let pageTitle = 'Note view'
    const navigate = useNavigate()

    let actionMenuList = [
        {
            label: 'Edit note',
            action: () => navigate('/note/edit/' + id, {
                state: noteQuery.data
            })
        },
        {
            label: 'Delete note',
            action: () => {
                if (prompt("Are you sure to delete this note? type 'Yes' to confirm.") == 'yes') {
                    alert('Note deletion in progress')
                } else {
                    alert("Aborted!")
                }
            }
        }
    ]

    const { id } = useParams()
    const noteQuery = useQuery({
        queryKey: ['note', id],
        queryFn: () => noteService.getNoteById(id)
    })

    return (
        <>
            {noteQuery.data && <SubpageNavBar pageTitle={pageTitle} actionMenuList={actionMenuList} />}

            <div className="px-6 py-6 ">
                {noteQuery.isPending ? (
                    "Loading note..."
                ) : noteQuery.isSuccess && (
                    <div>
                        <Typography variant="h4" className="capitalize">
                            {noteQuery.data.title}
                        </Typography>
                        <Typography variant="small">
                            {formatDate(noteQuery.data.updatedAt)}
                        </Typography>
                        <NoteViewer content={noteQuery.data.content} />
                    </div>
                )}
                {noteQuery.isError && <div className="w-full h-screen flex items-center justify-center">Error loading note</div>}
            </div>        
            </>
    )
}

export default NoteView;