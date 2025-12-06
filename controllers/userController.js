const userModel = require('../models/userModel')

const getAllBooks = async(req,res) =>{
    try {
        const books = await userModel.getAllbooks()
        res.json(books)

    }
    catch (error) {
        res.status(500).json(
            {
                message : "Error Get All Book",
                status : 500
            }
        )
    }
}

const getBookByCode = async(req,res) =>{
    try {
        const book = await userModel.getBookByCode(req.params.code);
        
        if(!book){
            return res.status(404).json({
                message : 'data not found'
            })
            
        }
        res.json(book)

    }
    catch (error){
        res.status(500).json({message :error})
    }
}
const addBook = async(req,res) =>{
    const {kode,judul,pengarang,penerbit} = req.body
    let iskode=true
    let isjudul=true
    let msg= ""

    if(!kode){
        msg =  msg + "Kode Buku Wajib diiisi\n"
        iskode = false
    }
    else if(!judul){
        msg = msg + "Judul Buku Wajib diiisi\n"
        isjudul = false
    }
    if(iskode && isjudul){
        try {
            const affected = await userModel.addBook(req.body)
            if(affected==1){
                res.status(200).json({
                    msg:"Inserted successfully",
                    data:{...req.body}
                })
            }
        }catch (error) {
            res.status(400).json({
                message:error
            })
        }
    }
}

const delBook = async(req,res) =>{
    try{
        const result = await userModel.delBook(req.params.code)
        if(result==1){
            res.status(200).json({msg:"Deleted successfully"})
        }
        else{
            res.status(400).json({msg:"Failed"})
        }
    }
    catch(error){
        res.status(500).json({msg:error})
    }
}

module.exports = {getAllBooks,getBookByCode,addBook,delBook}