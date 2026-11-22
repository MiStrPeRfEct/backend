const express = require("express")
const {createNotesController, getAllNotesController, getSingleNoteController, updateNoteController, deleteNoteController,singleEntityUpdateController  } = require("../controllers/notes.controller")

const router = express.Router()

router.post("/create", createNotesController)

router.get("/allNotes", getAllNotesController)

router.get("/:id", getSingleNoteController)

router.put("/:id", updateNoteController) // update via PUT

router.patch("/:id/single",singleEntityUpdateController)



router.delete("/:id", deleteNoteController)
module.exports = router