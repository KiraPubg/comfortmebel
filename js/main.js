const addBtnOpt = document.querySelector(".modal__add-btn");
const modalSelects = document.querySelector(".modal__add-select");
const createButton = document.querySelector(".inputs__submit");

const MATERIAL = [
  { name: "Обычный", price: 600 },
  { name: "Премиум", price: 2000 },
  { name: "Люкс", price: 5000 },
];

const ALLRESULTS = [];

function totalPrice(width, length, count, material) {
  const myWidth = width / 1000;
  const myLength = length / 1000;
  const area = myWidth * myLength;
  const sum = area * material;
  const totalSum = sum * count;
  return totalSum;
}

createButton.addEventListener("click", () => {
  const width = document.querySelector(".inputs__width");
  const length = document.querySelector(".inputs__length");
  const count = document.querySelector(".inputs__count");
  const material = document.querySelector("#material");
  if (
    width.value.trim() !== "" &&
    length.value.trim() !== "" &&
    count.value.trim() !== ""
  ) {
    let priceOfMaterial = 0;
    ALLRESULTS.push({ width, length, count, material });
    MATERIAL.forEach((el) => {
      if (el.name === material.value) {
        priceOfMaterial = el.price;
      }
    });
    const totalSum = totalPrice(
      width.value,
      length.value,
      count.value,
      priceOfMaterial
    );
    const result = {
      resultWidth: width.value,
      resultLength: length.value,
      resultCount: count.value,
      material: material.value,
      summ: `${totalSum}(${priceOfMaterial} за м²)`,
    };
    const resultParent = document.createElement("div");
    resultParent.classList.add("table__result");

    Object.keys(result).forEach((el) => {
      const p = document.createElement("p");
      p.classList.add("table__result-item");
      p.innerText = result[el];
      p.classList.add(el);
      resultParent.appendChild(p);
    });
    document.querySelector(".table__results").appendChild(resultParent);

    width.value = "";
    length.value = "";
    count.value = "";
    material.selectedIndex = 0;
  }
});
