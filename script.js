// CampusFest - Responsive College Event Portal
// Edit this array to add, remove, or update the events shown on the website.
const events = [
  {id:1,title:"Rhythm & Roots",category:"Cultural",day:"18",month:"JAN",date:"18 January 2027",time:"10:00 AM",venue:"Open Air Auditorium",description:"A vibrant celebration of music, dance, and performances from across campus.",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80"},
  {id:2,title:"CodeSprint 2027",category:"Technical",day:"22",month:"JAN",date:"22 January 2027",time:"09:30 AM",venue:"Computer Science Block",description:"Team up, solve real-world challenges, and show what you can build.",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"},
  {id:3,title:"Design Thinking Lab",category:"Workshop",day:"25",month:"JAN",date:"25 January 2027",time:"11:00 AM",venue:"Innovation Hub",description:"Turn a simple idea into a creative solution through hands-on activities.",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"},
  {id:4,title:"Campus Cup",category:"Sports",day:"29",month:"JAN",date:"29 January 2027",time:"08:00 AM",venue:"College Sports Ground",description:"Bring your team spirit and take part in a day full of friendly competition.",image:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80"},
  {id:5,title:"Theatre Unplugged",category:"Cultural",day:"02",month:"FEB",date:"02 February 2027",time:"04:00 PM",venue:"Main Auditorium",description:"Stories, stagecraft, and performances created by talented student artists.",image:"https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80"},
  {id:6,title:"AI Starter Workshop",category:"Workshop",day:"06",month:"FEB",date:"06 February 2027",time:"10:30 AM",venue:"Seminar Hall 2",description:"Explore beginner-friendly AI concepts and build your first mini project.",image:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80"}
];

const eventsGrid = document.getElementById("eventsGrid");
const eventSelect = document.getElementById("eventSelect");
const searchInput = document.getElementById("eventSearch");
let activeCategory = "All";

function renderEvents() {
  const term = searchInput.value.trim().toLowerCase();
  const visibleEvents = events.filter(event => {
    const matchesCategory = activeCategory === "All" || event.category === activeCategory;
    const matchesSearch = `${event.title} ${event.category} ${event.venue}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (!visibleEvents.length) {
    eventsGrid.innerHTML = '<div class="empty-state">No events found. Try another search or category.</div>';
    return;
  }

  eventsGrid.innerHTML = visibleEvents.map(event => `
    <article class="event-card">
      <div class="event-image">
        <img src="${event.image}" alt="${event.title}" loading="lazy">
        <div class="event-date">${event.day}<small>${event.month}</small></div>
      </div>
      <div class="event-content">
        <div class="event-meta">${event.category} &nbsp;·&nbsp; ${event.time}</div>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <div class="event-footer"><span>⌖ ${event.venue}</span><a href="#register" data-register="${event.id}">Register ↗</a></div>
      </div>
    </article>`).join("");

  eventsGrid.querySelectorAll("[data-register]").forEach(link => {
    link.addEventListener("click", () => {
      eventSelect.value = link.dataset.register;
    });
  });
}

function populateEventOptions() {
  eventSelect.innerHTML = '<option value="">Choose an event</option>' +
    events.map(event => `<option value="${event.id}">${event.title} — ${event.date}</option>`).join("");
}

document.getElementById("filterTabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderEvents();
});

searchInput.addEventListener("input", renderEvents);

document.getElementById("registrationForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("formMessage");
  const data = Object.fromEntries(new FormData(form).entries());
  const phone = data.phone.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    message.textContent = "Please enter a valid 10-digit phone number.";
    message.className = "form-message error";
    return;
  }

  const selectedEvent = events.find(item => String(item.id) === data.event);
  if (!selectedEvent) {
    message.textContent = "Please select an event.";
    message.className = "form-message error";
    return;
  }

  const registrations = JSON.parse(localStorage.getItem("campusFestRegistrations") || "[]");
  registrations.push({
    name: data.name.trim(),
    email: data.email.trim(),
    department: data.department.trim(),
    phone,
    eventId: selectedEvent.id,
    eventTitle: selectedEvent.title,
    registeredAt: new Date().toISOString()
  });
  localStorage.setItem("campusFestRegistrations", JSON.stringify(registrations));

  message.textContent = `Thank you, ${data.name.trim()}! Your registration for ${selectedEvent.title} has been saved in this browser.`;
  message.className = "form-message success";
  form.reset();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
populateEventOptions();
renderEvents();
