let budget = 0;
let totalSpent = 0;
let remainingBalance = 0;
let shoppingItems = [];
let getItem = JSON.parse(localStorage.getItem('item'))


let budgetInput = document.getElementById("budgetInput");
let setBudgetButton = document.getElementById("setBudget");
let totalBudgetDisplay = document.getElementById("totalBudget");
let totalSpentDisplay = document.getElementById("totalSpent");
let remainingBalanceDisplay = document.getElementById("remainingBalance");
let itemName = document.getElementById("itemName");
let itemPrice = document.getElementById("itemPrice");
let addButton = document.getElementById("addItem");
let shoppingList = document.getElementById("shoppingItems");

setBudgetButton.addEventListener("click", function() {
    budget = Number(budgetInput.value);
    if (budget <= 0 || budgetInput.value === "") {
        alert("Enter a valid budget");
    } else {
        localStorage.setItem('item', JSON.stringify(shoppingItems))
        totalBudgetDisplay.innerHTML = "₦" + budget;
        calculateTotal();
    }
});
addButton.addEventListener("click", function() {
    let name = itemName.value;
    let price = Number(itemPrice.value);
    if (name === "" || price <= 0 || itemPrice.value === "") {
        alert("Enter an item and its price");
    } else {
        let newItem = {
            name: name,
            price: price
        };
        shoppingItems.push(newItem);
        itemName.value = "";
        itemPrice.value = "";
        displayItems();
        calculateTotal();
    }
});
function displayItems() {
    shoppingList.innerHTML = "";
    shoppingItems.forEach(function(item) {
        shoppingList.innerHTML += `
            <div class="shopping-item">
                <span>${item.name}</span>
                <strong>₦${item.price}</strong>
            </div>
        `;
    });
}
function calculateTotal() {
    totalSpent = 0;
    shoppingItems.forEach(function(item) {
        totalSpent = totalSpent + item.price;
    });
    remainingBalance = budget - totalSpent;
    totalSpentDisplay.innerHTML = "₦" + totalSpent;
    remainingBalanceDisplay.innerHTML = "₦" + remainingBalance;
}