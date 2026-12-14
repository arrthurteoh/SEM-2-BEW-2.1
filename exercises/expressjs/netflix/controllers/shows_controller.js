const Show = require("../models/Show")

exports.addNewShow = (req, res) => {
    const newShow = new Show(req.body)
    newShow.save()
    res.json(newShow)
}

exports.updateShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findById(showId)

    const {title, creator, premiere_year, end_year, seasons, genre, rating} = req.body

    if(title !== undefined) show.title = title
    if(creator !== undefined) show.creator = creator
    if(premiere_year !== undefined) show.premiere_year = premiere_year
    if(end_year !== undefined) show.end_year = end_year
    if(seasons !== undefined) show.seasons = seasons
    if(genre !== undefined) show.genre = genre
    if(rating !== undefined) show.rating = rating

    await show.save()
    res.json(show)
}

exports.deleteShow = async (req, res) => {
    try {
        const showId = req.params.id
        const deletedShow = await Show.findByIdAndDelete(showId)

        if (!deletedShow) {
            return res.status(404).json({ message: "Show not found" })
        }

        res.json({ message: "Show deleted successfully", deletedShow })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
