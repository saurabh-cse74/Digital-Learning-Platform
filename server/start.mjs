import express from "express";
import app from "./index.mjs";
app.use(express.static("dist"));
const server = app.listen(
  Number(process.env.PORT || 0),
  process.env.HOST || "::1",
  () => {
    const { address, port } = server.address();
    console.log(
      "Aetherius ready at http://" +
        (address.includes(":") ? "[" + address + "]" : address) +
        ":" +
        port,
    );
  },
);
