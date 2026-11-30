const create = (req,res)=>{
    console.log("hello")

    console.log(req.body)
    console.log(req.files)
   
}

module.exports = {create}