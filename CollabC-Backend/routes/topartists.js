const express = require("express");
const router = express.Router();
const {demoArtists} = require("./artists");

router.get("/top",(req,res)=>{
    const  topArtists = demoArtists.filter((artist)=> artist.isTop);
    setTimeout(()=> res.json(topArtists),400);
});

module.exports = router;