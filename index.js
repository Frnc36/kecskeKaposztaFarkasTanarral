const KECSKE = "kepek/kecske2.png";
const KAPOSZTA = "kepek/kaposzta.png";
const FARKAS = "kepek/farkas.png";
/* cosnt-tal adott nevek érdemes nagybetűkkel írni */
/* ezek a változók jellemtik a program állapotát */
const BALLISTA = [KECSKE];
const CSONAKLISTA = [FARKAS];
const JOBBLISTA = [KAPOSZTA];
/* megfogom a HTML DOM elemeket */
const BALPARTELEM = document.querySelector("#bal p");
const JOBBPARTELEM = document.querySelector("#jobb p");
const CSONAKELEM = document.querySelector("#csonak");
/* consol-ra kilehetne írni, ellenörzésként */

function megjelenit(lista = [], szuloElem = "", hely = "") {
  /* a program aktuáli állapotát jeleníti meg */
  let htmlSzoveg = "";
  for (let index = 0; index < lista.length; index++) {
    htmlSzoveg += `<img src="${lista[index]}" alt="" id="${hely}_${index}">`;
  }
  /* console.log(htmlSzoveg); */
  szuloElem.innerHTML = htmlSzoveg;
}

function init() {
  megjelenit(BALLISTA, BALPARTELEM, "b");
  megjelenit(JOBBLISTA, JOBBPARTELEM, "j");
  megjelenit(CSONAKLISTA, CSONAKELEM, "cs");
  esemenyKezelok();
}
init();

function esemenyKezelok() {
  const KEPEKELEMEK = document.querySelectorAll("img");
  console.log(KEPEKELEMEK);
  for (let index = 0; index < KEPEKELEMEK.length; index++) {
    KEPEKELEMEK[index].addEventListener("click", function (event) {
      console.log(event.target.id);
      let hely = event.target.id.split("_")[0];
      let i = event.target.id.split("_")[1];
      console.log(hely, i);
      switch (hely) {
        case "b":
          CSONAKLISTA.push(BALLISTA[i]);
          BALLISTA.splice(i, "1"); /* törli a ballistávól az i-dik poziról 1db elemet*/
          break;
          case "cs":
          JOBBLISTA.push(CSONAKLISTA[i]);
          CSONAKLISTA.splice(i, "1"); 
          break;
          case "j":
          CSONAKLISTA.push(JOBBLISTA[i]);
          JOBBLISTA.splice(i, "1"); 
          break;

        default:
          break;
      }
      init();
    });
  }
}
