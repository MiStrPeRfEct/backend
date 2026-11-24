const multer = require("multer")

// disk storage fro local

const storageForLocal = multer.diskStorage({
    destination : (req, file, cb)=>{
        cb(null, "uploads/")
        
    },
    filename : (req, file, cb)=>{
        cb(null, Date.now()+"-"+file.originalname)
        
    }
})

// storage for server

const storageForServer = multer.memoryStorage()


const upload = multer({storage: storageForLocal})

module.exports = upload