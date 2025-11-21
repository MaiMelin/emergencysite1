/*KØDBEN*/

const Koedben = document.querySelector("#hotspotKoedben");

console.log(document.querySelector("#hotspotKoedben"));

document
  .querySelector("#hotspotKoedben")
  .addEventListener("mouseover", mouseoverKoedben);

function mouseoverKoedben() {
  console.log("#mouseOverKoedben");
  document.querySelector("#hotspotKoedben").style.fill = "purple";
}

document
  .querySelector("#hotspotKoedben")
  .addEventListener("click", clickKoedben);
function clickKoedben() {
  console.log("clickKoedben");
  document.querySelector(".info-text > h2").textContent = "Kødben";
  document.querySelector(".placeholder").textContent =
    "Du tager benet og kaster det. Kødbenet lander i hjørnet af gangen, men hunden sidder på sin plads, med sit blik på dig. Det ser ikke ud til, at hunden vil have kødbenet.";
  document.querySelector("#efficiency").innerHTML = `<h3>Hints</h3>
  <p>Husk at kigge på billedet</p>`;

  document.querySelector("requirement").innerHTML = `<h3>Hints</h3>
  <p>Husk at kigge på billedet </p>`;
}

/*PIND*/

const Pind = document.querySelector("#hotspotPind");

console.log(document.querySelector("#hotspotPind"));

document
  .querySelector("#hotspotPind")
  .addEventListener("mouseover", mouseOverPind);

function mouseOverPind() {
  console.log("#mouseOverPind");
  document.querySelector("#hotspotPind").style.fill = "purple";
}

document.querySelector("#hotspotPind").addEventListener("click", clickPind);
function clickPind() {
  console.log("clickPind");
  document.querySelector(".info-text > h2").textContent = "Pind";
  document.querySelector(".placeholder").textContent =
    "Du tager pinden og kaster den, men stadig ingen reaktion. Hunden kigger fortsat til højre, med et sørgeligt blik";
  document.querySelector("efficiency").innerHTML = `<h3>Mai</h3>
  <p>Bla bla weekend</p>`;

  document.querySelector("requirement").innerHTML = `<h3>Mai</h3>
  <p>Bla bla god weekend</p>`;
}

/*DØR*/
const DØR = document.querySelector("#hotspotDoer");

console.log(document.querySelector("#hotspotDoer"));

document
  .querySelector("#hotspotDoer")
  .addEventListener("mouseover", mouseOverDoer);

function mouseOverDoer() {
  console.log("#mouseOverDoer");
  document.querySelector("#hotspotDoer").style.fill = "purple";
}

document.querySelector("#hotspotDoer").addEventListener("click", clickDoer);
function clickDoer() {
  console.log("clickDoer");
  document.querySelector(".info-text > h2").textContent = "Dør";
  document.querySelector(".placeholder").textContent =
    "Du vælger at blive hjemme fra arbejde som den eneste rigtige løsning. Hunden logrer endelig med halden og smiler! Du valgte det rigtige hotspot, og har nu løst dit emergency. Den eneste rigtige løsning på dette emergency er at blive hjemme ";
  document.querySelector("efficiency").innerHTML = `<h3>Hints</h3>
  <p>Husk at kigge på billedet</p>`;

  document.querySelector("requirement").innerHTML = `<h3>Hints</h3>
  <p>Husk at kigge på billedet</p>`;
}

/*Forms*/

document.querySelector("#webform").addEventListener("submit", function (e) {
  e.preventDefault();

  const fornavn = document.querySelector("#fornavn").value;
  const situation = document.querySelector("#situation").value;
  const loesning = document.querySelector("#loesning").value;

  const summary = `
    <h3>Tak, ${fornavn}!</h3>
    <p><strong>Situation:</strong> ${situation || "Ingen beskrivelse"}</p>
    <p><strong>Løsning:</strong> ${loesning || "Ingen"}</p>
  `;

  document.querySelector("#form-summary article").innerHTML = summary;
});
