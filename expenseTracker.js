let budgetInput = document.querySelector("#totalAmount");
let amountInput = document.querySelector("#amount");
let nameInput = document.querySelector("#name");
let categoryInput = document.querySelector("#types");

let addBtn = document.querySelector("#addBtn");

let budgetText = document.querySelector("#budget");
let spentText = document.querySelector("#spent");
let remainingText = document.querySelector("#remaining");

let ul = document.querySelector("#taskList");

let totalBudget = 0;
let spent = 0;

budgetInput.addEventListener("change", function () {

    totalBudget = Number(budgetInput.value);

    if (totalBudget <= 0) {
        alert("Enter valid budget");
        return;
    }

    budgetText.innerText = "Total : ₹" + totalBudget;
    remainingText.innerText = "Remaining : ₹" + (totalBudget - spent);
});

addBtn.addEventListener("click", function () {

    let amount = Number(amountInput.value);
    let name = nameInput.value.trim();
    let category = categoryInput.value;

    if (
        amount <= 0 ||
        name === "" ||
        category === ""
    ) {
        alert("Fill all fields");
        return;
    }

    let item = document.createElement("li");

    let span = document.createElement("span");

    span.innerText = category + " | " + name + " | ₹" + amount;

    let delBtn = document.createElement("button");

    delBtn.innerText = " Delete";

    delBtn.addEventListener("click", function () {

        spent = spent - amount;

        spentText.innerText = "Spent : ₹" + spent;

        remainingText.innerText = "Remaining : ₹" + (totalBudget - spent);

        item.remove();

    });

    item.appendChild(span);
    item.appendChild(delBtn);

    ul.appendChild(item);

    spent = spent + amount;

    spentText.innerText = "Spent : ₹" + spent;

    remainingText.innerText = "Remaining : ₹" + (totalBudget - spent);

    amountInput.value = "";
    nameInput.value = "";
    categoryInput.value = "";

    amountInput.focus();

});