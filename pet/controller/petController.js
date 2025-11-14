const Pet = require("../models/petModel");

exports.createPet = async (req, res) => {
    try {
        const {name, type, age} = req.body;
        if (!name) {
            res.status(400).json({error: "Must have name"})
        }
        if (!type) {
            res.status(400).json({error: "Must have type"})
        }
        const pet = new Pet({name, type, age});
        const saved = await pet.save();
        return res.status(201).json(saved);
    } catch (err) {
        return res.status(500).json({error: "Server error"})
    }
}

exports.readPets = async (req, res) => {
    try {
        const pets = await Pet.find();
        if (!pets) {
            return res.status(404).json({error: "No pets found found"})
        } else {
            return res.status(200).json(pets);
        }
    } catch (err) {
        return res.status(500).json({error: "Server error"})
    }
}

exports.readPetByName = async (req, res) => {
    try {
        const name = req.query.name || req.body.name;
        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
        }
        const pet = await Pet.findOne({ name });
        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }
        return res.status(200).json(pet);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
};

exports.readPetById = async (req, res) => {
    try {
        const {id} = req.params;
        if (!id) {
            return res.status(404).json({error: "Not found ID"})
        }
        const pet = await Pet.findOne(id);

        if (!pet) {
            return res.status(404).json({error: "Pet not found"})
        }
        return res.status(200).json(pet);

    } catch (err) {
        res.status(500).json({error: "Server error"})
    }
}


exports.updatePetById = async (req, res) => {
    try {
        const {id} = req.params;
        if (!id) {
            return res.status(400).json({error: "Must have id"})
        }
        const update = req.body;
        if (!update) {
            return res.status(400).json({error: "Must have update"})
        }
        const updated = await Pet.findByIdAndUpdate(id, update, {new: true, runValidators: true});
        if (!updated) {
            return res.status(404).json({error: "No pets found with id"})
        }

        return res.json(updated);
    } catch (err) {
        return res.status(500).json({error: "Server error"})
    }
}

exports.deletePetById = async (req, res) => {
    try {
        const {id} = req.params;
        if (!id) {
            return res.status(400).json({error: "Must have id"})
        }
        const deleted = await Pet.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({error: "No pets found with id"})
        }
        return res.status(200).json(deleted);
    } catch (err) {
        return res.status(500).json({error: "Server error"})
    }
}