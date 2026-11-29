const closeBtn = document.querySelector(".close");
const formDiv = document.querySelector("#form");
const form = document.querySelector("form");
const createProduct = document.querySelector("#create-product");
const productsDiv = document.querySelector(".products");
const submit = document.querySelector("#submit");
const productsArr = JSON.parse(localStorage.getItem("products")) || [];
let updateIndex = null;

closeBtn.addEventListener("click", () => {
  formDiv.style.display = "none";
});

createProduct.addEventListener("click", () => {
  formDiv.style.display = "flex";
});

const ui = () => {
  productsDiv.innerHTML = "";
  productsArr.forEach((elem, index) => {
    productsDiv.innerHTML += `
    <div class="product-card">
          <div class="img">
            <img
              src="${elem.imageUrl}"
              alt=""
            />
          </div>
          <div class="text">
            <p>${elem.productName}</p>
            <p>${elem.description}</p>
            <p>$ ${elem.price}</p>
          </div>
          <div class="btns">
            <button class="edit" onclick="updateProduct('${elem.productName}')">update</button>
            <button class="delete" onclick="deleteProduct('${index}')">Delete</button>
          </div>
        </div>`;
  });
};
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let productName = event.target[0].value;
  let description = event.target[1].value;
  let price = event.target[2].value;
  let imageUrl = event.target[3].value;

  if (
    productName.trim() === "" ||
    description.trim() === "" ||
    imageUrl.trim() === "" ||
    price.trim() === ""
  ) {
    alert("please input all the fields");
    return;
  }
  let obj = {
    productName,
    description,
    imageUrl,
    price,
  };

  if (updateIndex != null) {
    productsArr[updateIndex] = obj;
    updateIndex = null;
    submit.innerHTML = "Create";
  } else {
    productsArr.push(obj);
  }
  localStorage.setItem("products", JSON.stringify(productsArr));
  ui();
  console.log(productsArr);
  form.reset();
  formDiv.style.display = "none";
});

const updateProduct = (name) => {
  formDiv.style.display = "flex";
  submit.innerHTML = "Update";
  let product = productsArr.find((ele) => ele.productName === name);
  updateIndex = productsArr.findIndex((ele) => ele.productName === name);
  form[0].value = product.productName;
  form[1].value = product.description;
  form[2].value = product.price;
  form[3].value = product.imageUrl;
};

const deleteProduct = (index) => {
  productsArr.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productsArr));

  ui();
};

ui();
