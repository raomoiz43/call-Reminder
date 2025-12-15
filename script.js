// Select elements
const addBtn = document.getElementById('addBtn');
const closeBtn = document.getElementById('closeBtn');
const popupOverlay = document.getElementById('popupOverlay');
const form = document.querySelector('.popup');
const upbtn = document.querySelector('#upbtn');
const downbtn = document.querySelector('#downbtn');
const stack = document.querySelector("#cardStack");
let cards; // Declare cards globally or inside updateStack


// code start here 


// Open popup
addBtn.addEventListener('click', () => {
    popupOverlay.classList.add('active');
});

// Close popup
closeBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent form submission
    popupOverlay.classList.remove('active');
});


popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('active');
    }
});

// save in local storage
function saveToLocalStorage(obj) {
    let oldTasks = localStorage.getItem("tasks");
    if (oldTasks === null) {
        oldTasks = [];
    } else {
        oldTasks = JSON.parse(oldTasks);
    }
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
}

// Control visibility of initial heading
function checkTasksAndToggleHeading() {
    let hideHeading = document.querySelector(".heading");
    if (localStorage.getItem("tasks") === null || JSON.parse(localStorage.getItem("tasks")).length === 0) {
        hideHeading.style.display = 'flex';
    } else {
        hideHeading.style.display = 'none';
    }
}
checkTasksAndToggleHeading();


// Form validation and submission
form.addEventListener('submit', (dets) => {
    dets.preventDefault();

    // Get form inputs
    const imageUrl = form.querySelector('input[placeholder="https://example.com/photo.jpg"]');
    const fullName = form.querySelector('input[placeholder="Enter full name"]');
    const homeTown = form.querySelector('input[placeholder="Enter home town"]');
    const countryCode = document.querySelector('#countryCode'); // This is the <select> element
    const phoneNumber = form.querySelector('input[placeholder="e.g., 5551234567"]'); // This is the <input> element
    const purpose = form.querySelector('input[placeholder="e.g. Quick appointment note"]');
    const category = form.querySelector('input[name="cat"]:checked');

    // Get the *values* for validation and storage
    const phoneNumberValue = phoneNumber ? phoneNumber.value.trim() : '';
    const countryCodeValue = countryCode ? countryCode.value : '';

    // Validation
    if (!imageUrl.value.trim()) {
        alert("Image URL is required.");
        imageUrl.focus();
        return;
    }

    if (!fullName.value.trim()) {
        alert("Full Name is required.");
        fullName.focus();
        return;
    }

    if (!homeTown.value.trim()) {
        alert("Home Town is required.");
        homeTown.focus();
        return;
    }

    if (!purpose.value.trim()) {
        alert("Purpose is required.");
        purpose.focus();
        return;
    }

    if (!countryCodeValue) { 
        alert("Country Code is required.");
        countryCode.focus();
        return;
    }

    if (!phoneNumberValue) { 
        alert("Phone Number is required.");
        phoneNumber.focus();
        return;
    }
    
    if (phoneNumberValue.length < 7) { 
        alert("Please enter a valid phone number (at least 7 digits).");
        phoneNumber.focus();
        return;
    }
    if (!category) {
        alert("Please select a Category.");
        return;
    }

    // Success - Form is valid
    console.log("Form submitted successfully");

    // Save the correct values
    saveToLocalStorage({
        imageUrl: imageUrl.value,
        fullName: fullName.value,
        homeTown: homeTown.value,
        purpose: purpose.value,
        category: category.value,
        countryCode: countryCodeValue, 
        phoneNumber: phoneNumberValue, 
    });

    // Close popup and reset form
    popupOverlay.classList.remove('active');
    form.reset();

    // Re-render and apply styling
    shownCards();
    checkTasksAndToggleHeading();
});


// create cards 
function shownCards() {
    // Clear the stack before re-rendering
     

    let AllCard = JSON.parse(localStorage.getItem('tasks'));

    if (AllCard) {
        AllCard.forEach((cardsHtml) => {
            let card =
                `<div class="call-card" data-pos="0">
                    <div class="card-header">
                        <div class="avatar">
                            <img src="${cardsHtml.imageUrl}" alt="Avatar">
                        </div>
                        <div class="name">${cardsHtml.fullName}</div>
                    </div>
                    <div class="card-body">
                        <span>Home town</span>
                        <span>${cardsHtml.homeTown}</span>
                        <span>Purpose</span>
                        <span>${cardsHtml.purpose}</span>
                        <span>Category</span>
                        <span>${cardsHtml.category}</span>
                        
                    </div>
                    <div class="card-actions">
                        <a class="btn btn-call" href="tel:${cardsHtml.countryCode}${cardsHtml.phoneNumber}" target="_blank"><button class="btn btn-call"><i class="fa-solid fa-phone"></i> Call</button></a>
                        <a class="btn btn-message" href="https://wa.me/${cardsHtml.countryCode}${cardsHtml.phoneNumber}" target="_blank"><button class="btn btn-message">Message</button></a>
                    </div>
                </div>`;
            stack.innerHTML += card;
        });
    }

    // Apply the stacking styles immediately after rendering
    updateStack(); 
} 

// Move Cards

// update css cards
function updateStack() {
    // Re-select cards inside the function to get the current state
    cards = document.querySelectorAll("#cardStack .call-card");

    cards.forEach((card, i) => {
        if (i < 3) {
            // ERROR FIX: Changed 'cards' to 'card'
            card.style.display = 'block'; // Ensure the top 3 are visible
            card.style.zIndex = 3 - i; 
            card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`; 
            card.style.opacity = `${1 - i * 0.02}`; 
        } else {
            card.style.display = 'none';
        }
    });

}

// up Move
upbtn.addEventListener('click', () => {
    let lastchild = stack.lastElementChild;
    if (lastchild) {
        stack.insertBefore(lastchild, stack.firstElementChild)
        updateStack()
    }
})

// down move
downbtn.addEventListener('click', () => {
    let firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.append(firstChild)
        updateStack()
    }
})

// Initial load: show cards and apply styling
shownCards();