var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");

var searchInput = document.getElementById("searchInput");
var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate");

var currentIndex = -1; // Variable to store the index of the product being updated

var products;

if (localStorage.getItem("products") === null) {
  products = [];
} else {
  products = JSON.parse(localStorage.getItem("products"));
  displayProducts();
}

//! Add product
function addProduct() {
  if (
    validationName() &&
    validationPrice() &&
    validationCategory() &&
    validationDescription()
  ) {
    let product = {
      name: productNameInput.value.trim(),
      price: productPriceInput.value.trim(),
      category: productCategoryInput.value.trim(),
      description: productDescriptionInput.value.trim(),
      image: productImageInput.files.length
        ? `images/${productImageInput.files[0].name}`
        : "images/1.jpg",
    };
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    clearInputs();
    displayProducts();
    Swal.fire({
      title: "Product added successfully!",
      icon: "success",
      draggable: true,
    });
  } else {
    Swal.fire({
      title: "Please fill in all fields correctly!",
      icon: "error",
      draggable: true,
    });
  }
}

function clearInputs() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescriptionInput.value = "";
  productImageInput.value = "";

  productNameInput.classList.remove("is-valid");
  productPriceInput.classList.remove("is-valid");
  productCategoryInput.classList.remove("is-valid");
  productDescriptionInput.classList.remove("is-valid");
}

function displayProducts() {
  document.getElementById("totalProducts").innerHTML =
    ` Total : ${products.length} `;
  var cartona = "";
  for (var i = 0; i < products.length; i++) {
    cartona += createProduct(i);
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function deleteProduct(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      localStorage.setItem("products", JSON.stringify(products));
      displayProducts();
      Swal.fire({
        title: "Deleted!",
        text: "Your product has been deleted.",
        icon: "success",
        draggable: true,
      });
    }
  });
}

function searchProducts() {
  var term = searchInput.value.toLowerCase();
  var cartona = "";
  for (var i = 0; i < products.length; i++) {
    if (products[i].name.toLowerCase().includes(term)) {
      cartona += createProduct(i);
    }
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function createProduct(i) {
  var regex = new RegExp(searchInput.value, "gi");
  var highlightedName = products[i].name.replace(
    regex,
    (match) => `<span class="bg-warning">${match}</span>`,
  );

  return ` <div class="col-md-6 col-lg-4">
            <div class="card shadow-sm h-100 border-0">
              <img
                src="${products[i].image}"
                class="card-img-top"
                style="height: 220px; object-fit: cover"
              />

              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center">
                  <h5 class="fw-bold">${highlightedName}</h5>
                  <span class="badge bg-primary"> #${i + 1} </span>
                </div>

                <p class="text-muted mb-2">${products[i].category}</p>

                <p>${products[i].description}</p>

                <h4 class="text-success fw-bold">$${products[i].price}</h4>
              </div>

              <div class="card-footer bg-white border-0">
                <div class="d-grid gap-2">
                  <button onclick="setUpdateInfo(${i})" class="btn btn-outline-warning">Update</button>

                  <button  onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button>
                </div>
              </div>
            </div>
          </div>`;
}

function setUpdateInfo(index) {
  currentIndex = index;
  var product = products[index];
  productNameInput.value = product.name;
  productPriceInput.value = product.price;
  productCategoryInput.value = product.category;
  productDescriptionInput.value = product.description;
  // Note: Image input cannot be set programmatically for security reasons

  btnAdd.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
  // move the page to the top to show the form
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProduct() {
  btnAdd.classList.remove("d-none");
  btnUpdate.classList.add("d-none");
  if (
    validationName() &&
    validationPrice() &&
    validationCategory() &&
    validationDescription()
  ) {
    let updatedProduct = {
      name: productNameInput.value.trim(),
      price: productPriceInput.value.trim(),
      category: productCategoryInput.value.trim(),
      description: productDescriptionInput.value.trim(),
      image: productImageInput.files.length
        ? `images/${productImageInput.files[0].name}`
        : products[currentIndex].image,
    };
    products[currentIndex] = updatedProduct;
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    clearInputs();
    currentIndex = -1; // Reset the current index after updating
    Swal.fire({
      title: "Product updated successfully!",
      icon: "success",
      draggable: true,
    });
  } else {
    Swal.fire({
      title: "Please fill in all fields correctly!",
      icon: "error",
      draggable: true,
    });
  }
}

//! validation

function validationName() {
  var regex = /^[A-Z][a-z]{3,8}$/;
  let term = productNameInput.value.trim();
  var msgNameValidation = document.getElementById("msgNameValidation");
  if (term == "") {
    msgNameValidation.innerHTML = "Product name is required";
    msgNameValidation.classList.remove("d-none");
    productNameInput.classList.add("is-invalid");
    return false;
  } else if (!regex.test(term)) {
    msgNameValidation.innerHTML =
      "Product name must start with a capital letter and be 4-9 characters long not containing numbers or special characters";
    msgNameValidation.classList.remove("d-none");
    productNameInput.classList.add("is-invalid");
    return false;
  } else {
    msgNameValidation.classList.add("d-none");
    productNameInput.classList.remove("is-invalid");
    productNameInput.classList.add("is-valid");
    return true;
  }
}

function validationPrice() {
  var regex = /^[1-9][0-9]{0,4}$/;
  let term = productPriceInput.value.trim();
  var msgPriceValidation = document.getElementById("msgPriceValidation");
  if (term == "") {
    msgPriceValidation.innerHTML = "Product price is required";
    msgPriceValidation.classList.remove("d-none");
    productPriceInput.classList.add("is-invalid");
    return false;
  } else if (!regex.test(term)) {
    msgPriceValidation.innerHTML =
      "Product price must be a number between 1 and 99999";
    msgPriceValidation.classList.remove("d-none");
    productPriceInput.classList.add("is-invalid");
    return false;
  } else {
    msgPriceValidation.classList.add("d-none");
    productPriceInput.classList.remove("is-invalid");
    productPriceInput.classList.add("is-valid");
    return true;
  }
}

function validationCategory() {
  var regex = /^[A-Z][a-z]{3,8}$/;
  let term = productCategoryInput.value.trim();
  var msgCategoryValidation = document.getElementById("msgCategoryValidation");
  if (term == "") {
    msgCategoryValidation.innerHTML = "Product category is required";
    msgCategoryValidation.classList.remove("d-none");
    productCategoryInput.classList.add("is-invalid");
    return false;
  } else if (!regex.test(term)) {
    msgCategoryValidation.innerHTML =
      "Product category must start with a capital letter and be 4-9 characters long not containing numbers or special characters";
    msgCategoryValidation.classList.remove("d-none");
    productCategoryInput.classList.add("is-invalid");
    return false;
  } else {
    msgCategoryValidation.classList.add("d-none");
    productCategoryInput.classList.remove("is-invalid");
    productCategoryInput.classList.add("is-valid");
    return true;
  }
}

function validationDescription() {
  var regex = /^[A-Z][a-z]{3,20}$/;
  let term = productDescriptionInput.value.trim();
  var msgDescriptionValidation = document.getElementById(
    "msgDescriptionValidation",
  );
  if (term == "") {
    msgDescriptionValidation.innerHTML = "Product description is required";
    msgDescriptionValidation.classList.remove("d-none");
    productDescriptionInput.classList.add("is-invalid");
    return false;
  } else if (!regex.test(term)) {
    msgDescriptionValidation.innerHTML =
      "Product description must start with a capital letter and be 4-21 characters long not containing numbers or special characters";
    msgDescriptionValidation.classList.remove("d-none");
    productDescriptionInput.classList.add("is-invalid");
    return false;
  } else {
    msgDescriptionValidation.classList.add("d-none");
    productDescriptionInput.classList.remove("is-invalid");
    productDescriptionInput.classList.add("is-valid");
    return true;
  }
}

