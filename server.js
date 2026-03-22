const express = require("express");
const path = require("path");
const convert = require("xml-js");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// XML to JSON
app.post("/xmltojson", (req, res) => {
  const xml = req.body.text;

  console.log("XML received:", xml);

  if (xml && xml.includes("<") && xml.includes(">")) {
    const result = convert.xml2json(xml, {
      compact: true,
      spaces: 4
    });
    res.send(result);
  } else {
    res.send("Please write valid XML");
  }
});

// JSON to XML
app.post("/jsontoxml", (req, res) => {
  const jsonText = req.body.text;

  console.log("JSON received:", jsonText);

  if (jsonText && jsonText.trim().startsWith("{")) {
    const result = convert.json2xml(jsonText, {
      compact: true,
      spaces: 4
    });
    res.send(result);
  } else {
    res.send("Please write valid JSON");
  }
});

app.listen(3000, () => {
  console.log("Servidor a http://localhost:3000");
});