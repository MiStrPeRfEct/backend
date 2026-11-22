import React, { useEffect, useState } from "react";
import axios from "axios";
import NoteCard from "./components/NoteCard";

const App = () => {
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });

  const [allNotes, setAllNotes] = useState([]);

  const [updateNoteId, setUpdateNoteId] = useState(null);

  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  let getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:3000/notes/allNotes");
      setAllNotes(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllNotes();
  }, []);

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(updateNoteId){
      let res = await axios.put(
      `http://localhost:3000/notes/${updateNoteId}`,
      formValues,
    );

    setUpdateNoteId(null)

    }else{
      let res = await axios.post(
      "http://localhost:3000/notes/create",
      formValues,
    );

    }
    
      setUpdateNoteId(note._id)
    

    setFormValues({
      title: "",
      description: "",
    });
    getAllNotes();
  };

  let deleteNote = async (id) => {
    try {
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      getAllNotes();
    } catch (error) {
      console.log(error);
    }
  };

  let noteToUpdate = (note)=>{
    

    setFormValues({
      title: note.title,
      description: note.description
    })

  }

  return (
    <div className="h-screen p-5 flex flex-col gap-5">
      <h1 className="text-3xl font-semibold">NotesApp</h1>

      <form
        onSubmit={handleSubmit}
        className="w-70 flex flex-col gap-5 border border-gray-500 rounded p-4"
      >
        <input
          onChange={handleChange}
          name="title"
          value={formValues.title}
          className="p-2 outline-none text-xl rounded border border-gray-500"
          type="text"
          placeholder="Title"
        />
        <input
          onChange={handleChange}
          name="description"
          value={formValues.description}
          className="p-2 outline-none text-xl rounded border border-gray-500"
          type="text"
          placeholder="Description"
          minLength={20}
          required
        />

        <button className="bg-blue-500 text-white p-2 rounded cursor-pointer">
          Add Note
        </button>
      </form>
      <div className="flex gap-4 flex-wrap">
        {allNotes.map((val) => (
          <NoteCard key={val._id} note={val} deleteNote={deleteNote} noteToUpdate={noteToUpdate} />
        ))}
      </div>
    </div>
  );
};

export default App;
