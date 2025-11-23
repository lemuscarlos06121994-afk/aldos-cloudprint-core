const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.text({ type: "*/*" }));

let latestOrder = null;

// Printer fetches this
app.get("/cloudprnt", (req, res) => {
  // Printer is asking: "Do you have an order for me?"
  if (!latestOrder) {
    res.send("");
    return;
  }

  console.log("Printer fetched order:");
  console.log(latestOrder);

  const txt = latestOrder;
  latestOrder = null; // consume order

  res.set("Content-Type", "text/plain");
  res.send(txt);
});

// App sends order here
app.post("/order", (req, res) => {
  console.log("New order received:");
  console.log(req.body);

  latestOrder = req.body;
  res.json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Aldo's CloudPRNT Server is running.");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CloudPRNT server running on port ${PORT}`);
});
