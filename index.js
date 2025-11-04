const expresss = require("express");
const dotenv = require("dotenv").config();


const app = expresss();

const PORT = process.env.PORT || 5000;

app.use("/api/contacts", require("./routes/contactsRoutes.js"))

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})