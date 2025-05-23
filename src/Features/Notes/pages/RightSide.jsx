import { NoteViewer } from '../components/noteViewer';
import { Typography, Textarea, Input, Button } from "@material-tailwind/react"
import { useQuery } from "@tanstack/react-query";
import noteService from "../services/noteServices";
import { PencilSimple, Trash, X, Plus } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import CategorySelector from "../components/categorySelector";
import useCategory from "../hooks/useCategory";

export const RightSide = ({ selectedNoteId, isCreatingNewNote, setIsCreatingNewNote }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [categoryId, setCategoryId] = useState(null);
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    const categoryObjectsList = useCategory()

    const noteQuery = useQuery({
        queryKey: ["notes", selectedNoteId],
        queryFn: () => noteService.getNoteById(selectedNoteId),
        enabled: !!selectedNoteId,
    });

    useEffect(() => {
        if (!isCreatingNewNote && categoryObjectsList?.length > 0 && noteQuery.data) {
            setCategoryId(noteQuery.data?.categoryId._id);
            setTitle(noteQuery.data?.title)
            setContent(noteQuery.data?.content)
        }
    }, [isEditing, noteQuery.data, isCreatingNewNote]);

    const handleSubmit = async () => {
        if (isCreatingNewNote) {
            await noteService.createNote({ title, content, categoryId });
            setIsCreatingNewNote(false);
        } else {
            await noteService.updateNote({ title, content, categoryId, noteId: selectedNoteId });
            setIsEditing(false);
        }
        noteQuery.refetch();
    }

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            await noteService.deleteNote(selectedNoteId);
            noteQuery.refetch();
        }
    }

    const resetForm = () => {
        setTitle('');
        setContent('');
        setCategoryId(null);
        setIsEditing(false);
        setIsCreatingNewNote(false);
    }

    return (
        <div className='p-8 m-8 mt-0 w-full shadow-xl border rounded-lg bg-white'>
            <div className="flex items-center justify-between w-full mb-6">
                {!isEditing && !isCreatingNewNote ? (
                    <>
                        <Typography variant='h2' className="text-gray-800">{noteQuery.data?.title || 'Select a note'}</Typography>
                        <div className="flex items-center gap-4">
                            <Button
                                variant="text"
                                className="flex items-center gap-2"
                                onClick={() => setIsCreatingNewNote(true)}
                            >
                                <Plus size={20} />
                                New Note
                            </Button>
                            {selectedNoteId && (
                                <>
                                    <Button
                                        variant="text"
                                        className="flex items-center gap-2"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <PencilSimple size={20} />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="text"
                                        color="red"
                                        className="flex items-center gap-2"
                                        onClick={handleDelete}
                                    >
                                        <Trash size={20} />
                                        Delete
                                    </Button>
                                </>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="text"
                                color="red"
                                className="flex items-center gap-2"
                                onClick={resetForm}
                            >
                                <X size={20} />
                                Cancel
                            </Button>
                            <Typography variant="h3">
                                {isCreatingNewNote ? 'Create New Note' : 'Edit Note'}
                            </Typography>
                        </div>
                    </div>
                )}
            </div>

            {!isEditing && !isCreatingNewNote ? (
                selectedNoteId ? (
                    <NoteViewer content={noteQuery.data?.content} />
                ) : (
                    <div className="text-center py-12 text-gray-500">
                        <Typography variant="h4">Select a note or create a new one</Typography>
                    </div>
                )
            ) : (
                <div className="mt-5 space-y-6">
                    <Input
                        type='text'
                        variant="standard"
                        label="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-xl"
                    />

                    <CategorySelector
                        categoryId={categoryId}
                        setCategoryId={setCategoryId}
                    />

                    <Textarea
                        variant="standard"
                        value={content}
                        label="Content"
                        rows={20}
                        onChange={(e) => setContent(e.target.value)}
                        className="h-full overflow-auto resize-none"
                    />
                    
                    <div className="flex justify-end gap-4 pt-4">
                        <Button
                            variant='outlined'
                            onClick={resetForm}
                            className="px-6"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSubmit}
                            className="px-6"
                            disabled={!title || !content || !categoryId}
                        >
                            {isCreatingNewNote ? 'Create Note' : 'Save Changes'}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}