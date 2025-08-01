const mongoose = require("mongoose");
const Listing = require("./listing"); // adjust path if needed

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust")
    .then(() => console.log("Connected to DB"))
    .catch(err => console.log("DB connection error:", err));

const seedListing = async () => {
    await Listing.deleteMany({}); // optional: clears old listings

    const newListing = new Listing({
        title: "Test Stay",
        description: "A cozy retreat in Pune.",
        price: 1500,
        location: "Pune",
        country: "India"
    });

    const saved = await newListing.save();
    console.log("Seeded listing ID:", saved._id);

    mongoose.connection.close();
};

seedListing();