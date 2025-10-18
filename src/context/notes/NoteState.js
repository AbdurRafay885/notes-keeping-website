import React, { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState = (props) =>{
 const notesInitial = []
 const [notes, setNotes] = useState(notesInitial);

 //Adding a note
const addNote = (title, description, tag) =>{
     const note = {
        "_id": "ab7283",
        "user": "Ahmet",
        "title": title,
        "description": description,
        "tag": tag,
        "date": "08-08-2024",
        "_v":0
    }
    setNotes(notes.concat(note))
}

 //Deleting a note
const deleteNote = (id) =>{
    const newNotes = notes.filter((note) =>{return note._id!==id})
    setNotes(newNotes)
}

 //Editing a note
 const editNote = async (id, title, description, tag) =>{
    
let newNotes = JSON.parse(JSON.stringify(notes))
    for (let index = 0; index < newNotes.length; index++) {
        const element = newNotes[index];
        if(element._id === id){
            newNotes[index].title = title;
            newNotes[index].description = description;
            newNotes[index].tag = tag;
            break;
        }
    }
    setNotes(newNotes);
 }
    return(
        <NoteContext.Provider value={{notes, addNote, deleteNote, editNote}}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;