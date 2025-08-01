const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn , isOwner , validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")                                       // For index route
  .get(wrapAsync(listingController.index))
  .post(                                            // For Create Route
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );
  
// new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))  //show route
  .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing))  //Update Route
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));  //Delete Route



// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner , wrapAsync(listingController.renderEditForm));


module.exports = router;