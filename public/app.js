const btnXmlToJson = document.getElementById("btnXmlToJson");
const btnJsonToXml = document.getElementById("btnJsonToXml");

btnXmlToJson.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/xmltojson", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text: text })
  });

  const result = await res.text();
  document.getElementById("output").value = result;
});

btnJsonToXml.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/jsontoxml", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text: text })
  });

  const result = await res.text();
  document.getElementById("output").value = result;
});