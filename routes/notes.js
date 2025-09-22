const express = require('express')
const router = express.Router()
const {PrismaClient} = require('@prisma/client')
const prisma = new PrismaClient();
router.get('/', async (req, res) => {
    try {
        const notes = await prisma.notes.findMany({
            where: {author_id: 1}
        })
        res.status(200).json(notes)
    } catch (error) {
        console.log(error)
        res.status(500).send({msg: "Error GET FAILED" })
    }
})
router.get('/', async (req, res) => {
    try {
        const notes = await prisma.notes.findMany({
            where: {author_id: 1,
                    id: req.body.id
            }
        })
        res.status(200).json(notes)
    } catch (error) {
        console.log(error)
        res.status(500).send({msg: "Error GET FAILED" })
    }
})

module.exports = router

router.post('/', async (req, res) => {
    try {
        const newNote = await prisma.notes.create({
            data: {
                author_id: 1,
                note: req.body.text
            }
        
    })
    res.json({msg: "New note created", newNoteid: newNote.id})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({msg: "Error: POST failed" })
    }
    

})
router.delete('/', async (req,res) => {
    try {
        const notes = await prisma.notes.deleteMany({
            where: {author_id: 1,
                    id: req.body.id
            }
        })
        res.status(200).json({msg: "deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).send({msg: "Error: DELETE failed" })
    }
})
router.put('/', async (req, res) => {
    try {
        const newNote = await prisma.notes.update({
            data: {
                author_id: 1,
                note: req.body.text,
                id: req.body.id
            }
        
    })
    res.json({msg: "Note changed", newNoteid: newNote.id})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({msg: "Error: PUT failed" })
    }
    

})