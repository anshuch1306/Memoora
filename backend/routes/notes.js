const express = require('express');
const router = express.Router();
const fetchuser = require('../middleware/fetchuser');
const Notes = require('../models/Notes');
const { body, validationResult } = require('express-validator');

//Route 1:Get all the notes
router.get('/fetchnotes', fetchuser, async (req, res) => {
    try {
        const notes = await Notes.find({ user: req.user.id });
        res.json(notes);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
})

//Route 2: Add a new Note
router.post('/addnote', fetchuser, [
    body('title').trim().isLength({ min: 3 }),
    body('description').isLength({ min: 5 }),
], async (req, res) => {
    try {

        const { title, description, tag } = req.body;
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const note = new Notes({
            title, description, tag, user: req.user.id
        })

        const saveNote = await note.save();
        res.json(saveNote);

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
})


//Route 3: Update an exisitng note


router.put('/updatenote/:id', fetchuser, async (req, res) => {
    try {
        const { title, description, tag } = req.body;

        const note = await Notes.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        if (!note.user || note.user.toString() !== req.user.id) {
            return res.status(403).json({ error: "Not allowed" });
        }

        if (title !== undefined) note.title = title;
        if (description !== undefined) note.description = description;
        if (tag !== undefined) note.tag = tag;

        const updatedNote = await note.save();
        return res.json(updatedNote);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: "Server Error" });
    }
});


//Route 4: Delete a exisiting node

router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    try {
        // Find the note
        const note = await Notes.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        // Check ownership
        if (!note.user || note.user.toString() !== req.user.id) {
            return res.status(403).json({ error: "Not allowed" });
        }

        // Delete the note
        await Notes.findByIdAndDelete(req.params.id);

        return res.json({
            success: "Note has been deleted"
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: "Server Error" });
    }
});




module.exports = router