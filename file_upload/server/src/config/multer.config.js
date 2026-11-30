const multer = require("multer")

const storage = multer.memoryStorage({
    destination : (req, res , cb)=>{
        cb(null, "uploads/")

    },
    filename : (req, res, cb)=>{
        cb(null, Date.now() + "-" + res.originalname)

    }
})

const upload = multer({storage})

module.exports = upload