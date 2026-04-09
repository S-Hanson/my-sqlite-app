const btn = document.getElementById('colorBtn');
const itemForm = document.getElementById('itemForm');
const itemInput = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');

// Toggle Button Color
btn.addEventListener('click', function() {
    if (btn.classList.contains('color-state-1')) {
        btn.classList.remove('color-state-1');
        btn.classList.add('color-state-2');
    } else {
        btn.classList.remove('color-state-2');
        btn.classList.add('color-state-1');
    }
});

// Submit Form to Server
itemForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const text = itemInput.value;

    await fetch('/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
    });

    itemInput.value = ''; 
    loadItems(); 
});

// Load and Display Items
async function loadItems() {
    const response = await fetch('/items');
    const items = await response.json();
    
    itemList.innerHTML = ''; 
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.text;
        itemList.appendChild(li);
    });
}

loadItems();