# CampusFest – Responsive College Event Portal

## 1. Project overview
CampusFest is a responsive college event management frontend. Students can discover college events, filter and search the event list, view event details, and submit a registration form.

**Technology used**
- HTML5 – page structure and forms
- CSS3 – layout, colors, responsive design and animations
- JavaScript (ES6) – event rendering, filtering, search, validation and registration
- Browser Local Storage – saves demo registrations in the current browser

## 2. Main features
1. Home page with introduction and call-to-action buttons.
2. Event listing cards with date, category, time, venue and description.
3. Category filters: All, Cultural, Technical, Workshop and Sports.
4. Search events by title, category or venue.
5. Registration form with required-field, email and 10-digit phone validation.
6. Event gallery and About section.
7. Contact section with sample email address.
8. Responsive navigation menu for mobile screens.
9. Registration data saved in browser Local Storage.

## 3. Folder structure
```text
Responsive_College_Event_Portal/
│
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 4. Software requirements
- Windows, macOS or Linux
- Visual Studio Code
- A modern browser such as Google Chrome, Microsoft Edge or Firefox
- Internet connection for Google Fonts and the sample online images

## 5. How to open and run in VS Code
1. Download and extract `Responsive_College_Event_Portal.zip`.
2. Open Visual Studio Code.
3. Select **File → Open Folder**.
4. Choose the extracted `Responsive_College_Event_Portal` folder.
5. Open `index.html`.
6. Right-click inside the file and choose **Open with Live Server** if the Live Server extension is installed.
7. Alternatively, open the folder in File Explorer and double-click `index.html`.
8. The portal opens in your browser. No `npm install` or terminal command is required.

### Optional: Install Live Server
1. In VS Code, open Extensions using `Ctrl + Shift + X`.
2. Search for **Live Server**.
3. Install the extension.
4. Right-click `index.html` and choose **Open with Live Server**.

## 6. How to customize
### Change event details
Open `js/script.js` and edit the `events` array near the top. Each event contains:
- `title`
- `category`
- `day` and `month`
- `date` and `time`
- `venue`
- `description`
- `image`

Add another event by copying an existing event object and giving it a unique `id`.

### Change contact email
Open `index.html` and replace `events@yourcollege.edu` with the official college event contact email.

### Change colors
Open `css/style.css`. The main colors are defined at the top in the `:root` section.

## 7. How registration works
- The student fills in their name, email, department, phone number and event.
- HTML validation checks required fields and email format.
- JavaScript checks that the phone number contains exactly 10 digits.
- On successful submission, the registration is stored in the browser under the Local Storage key `campusFestRegistrations`.
- The page displays a success message.

**Important limitation:** This is a frontend demonstration. Registrations are stored only in the browser where they were submitted. There is no server, shared database, admin login, email notification or real ticket confirmation. Do not use real sensitive information in this demo.

## 8. Testing checklist
- [ ] Home page and navigation links work.
- [ ] Event cards are displayed.
- [ ] Each category filter shows matching events.
- [ ] Search filters by event title, category and venue.
- [ ] Empty search results show a helpful message.
- [ ] Registration cannot be submitted with missing required fields.
- [ ] Invalid email and phone numbers are rejected.
- [ ] Valid registration displays a success message.
- [ ] Refresh the page and check browser Local Storage for saved registration data.
- [ ] Check the layout on desktop and mobile screen sizes.

## 9. Future enhancements
- Backend using Node.js and Express.
- MySQL database for central registration storage.
- Student login and admin dashboard.
- Email confirmation and QR-code tickets.
- Event capacity and wait-list management.

## 10. Conclusion
CampusFest provides a simple, attractive and mobile-friendly way to present college events and collect demonstration registrations. It demonstrates practical use of HTML5, CSS3 and JavaScript DOM manipulation.
