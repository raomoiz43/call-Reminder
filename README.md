<h1>Call Reminder App :</h1>

A lightweight, front-end Call Reminder application built using HTML, CSS, and JavaScript. The app allows users to create call notes, store them locally, and manage reminders using a clean card-stack interface.

<h3>Features:</h3>

Create call reminders with:

Image URL

Full Name

Home Town

Purpose of Call

Priority Category (Emergency, Important, Urgent, No Rush)

Popup-based form UI

Input validation before saving data

LocalStorage support (data persists on refresh)

Dynamic card generation from saved data

Card stack navigation (move up/down)

Responsive UI design

No backend required

<h3>Technologies Used</h3>

HTML5

CSS3

JavaScript

<h3>Project Structure</h3>
call-reminder-app/ <br>
├── index.html      # Main HTML structure<br>
├── style.css       # Complete UI styling<br>
├── script.js       # Application logic<br>
└── README.md       # Project documentation<br>

<h3>How It Works</h3>

Click the + button to open the popup form.

Fill in all required fields and select a category.

Submit the form to save the reminder.

Data is stored in the browser’s LocalStorage.

Saved reminders are displayed as stacked cards.

Use the up and down buttons to rotate cards.

Validation Rules

All input fields are mandatory.

A category must be selected.

Submission is blocked until validation passes.

Data Storage

All reminders are stored under the tasks key in localStorage.

Data format:

{
  "imageUrl": "",
  "fullName": "",
  "homeTown": "",
  "purpose": "",
  "category": ""
}

Browser Compatibility

Works on all modern browsers that support:

ES6 JavaScript

LocalStorage

CSS Flexbox & Grid

License

This project is open-source and free to use for learning and personal projects.

Author

Developed by Moiz Rao
