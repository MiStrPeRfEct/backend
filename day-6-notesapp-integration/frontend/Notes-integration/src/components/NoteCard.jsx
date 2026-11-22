import React from 'react'

const NoteCard = ({note, deleteNote, noteToUpdate}) => {
  return (
    <div className="w-[30%] border border-gray-500 p-4 rounded-xl flex flex-col gap-4">
        <h1>Note: {note.title}</h1>
        <p className='text-xs'>Description: {note.description.length >20 ? note.description.substring(0, 20) + '...' : note.description}</p>
        <div className='flex justify-between  '>
            <button className="bg-yellow-600 p-2 text-white rounded" >{
            updateNoteId ? 'Update Note' : "Add Note"}</button>
            <button className="bg-red-600 p-2 text-white rounded" onClick={()=>deleteNote(note._id)}>Delete</button>
        </div>
    </div>
  )
}

export default NoteCard
