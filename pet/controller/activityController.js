const Activity = require("../models/activityModel");
const Pet = require("../models/petModel");

module.exports.feed = async (req, res) => {
    try {
        const {id} = req.params;
        const pet = await Pet.findById(id);
        if (!pet) {
            return res.status(404).json({
                message: `Not found`,
            })
        }
        pet.activities.push(req.body);
        await pet.save();

        return res.status(200).json(pet)

    } catch (err) {
        return res.status(400).json({error: "fejl"})
    }
}
