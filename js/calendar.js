// js/calendar.js
class CalendarManager {
    constructor(blockedDates, bookedDates, unavailableDates) {
        this.blockedDates = blockedDates;
        this.bookedDates = bookedDates;
        this.unavailableDates = unavailableDates;
        this.currentMonth = new Date().getMonth();
        this.currentYear = new Date().getFullYear();
        this.init();
    }

    init() {
        this.generateCalendar();
        this.setupEventListeners();
    }

    // Fix for date timezone issues
    formatDateForInput(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatDateForComparison(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Calendar functionality
    generateCalendar(month = this.currentMonth, year = this.currentYear) {
        this.currentMonth = month;
        this.currentYear = year;
        
        const calendar = document.getElementById('calendar');
        const today = new Date();
        const currentDate = new Date(year, month);
        
        // Create calendar header with navigation
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        
        const header = document.createElement('div');
        header.className = 'calendar-header';
        header.innerHTML = `
            <div class="calendar-navigation">
                <button class="nav-btn" onclick="calendarManager.previousMonth()">
                    <img src="assets/arrow-left-s-line.svg" class="svg-icon" alt="Prev">
                </button>
                <div class="calendar-title">
                    <h3>${monthNames[month]} ${year}</h3>
                </div>
                <button class="nav-btn" onclick="calendarManager.nextMonth()">
                    <img src="assets/arrow-right-s-line.svg" class="svg-icon" alt="Next">
                </button>
            </div>
            <div class="calendar-quick-nav">
                <button class="quick-nav-btn" onclick="calendarManager.goToToday()">
                    TODAY
                </button>
            </div>
        `;
        
        // Create calendar grid
        const grid = document.createElement('div');
        grid.className = 'calendar-grid';
        
        // Add day headers
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayNames.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            grid.appendChild(dayHeader);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Add empty cells for days before first day of month
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            grid.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateString = this.formatDateForComparison(date);
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            // Create today's date for comparison (without time)
            const todayCompare = new Date();
            todayCompare.setHours(0, 0, 0, 0);
            
            // Check date status
            if (date < todayCompare) {
                dayElement.classList.add('past');
                dayElement.innerHTML = `
                    <div class="day-number">${day}</div>
                    <div class="day-status">Past</div>
                `;
            } else if (this.bookedDates.includes(dateString)) {
                dayElement.classList.add('booked');
                dayElement.innerHTML = `
                    <div class="day-number">${day}</div>
                    <div class="day-status">Booked</div>
                `;
            } else if (this.blockedDates[dateString]) {
                dayElement.classList.add('blocked');
                dayElement.innerHTML = `
                    <div class="day-number">${day}</div>
                    <div class="day-status">Maintenance</div>
                `;
                dayElement.title = this.blockedDates[dateString];
            } else {
                dayElement.classList.add('available');
                dayElement.innerHTML = `
                    <div class="day-number">${day}</div>
                    <div class="day-status">Available</div>
                `;
                dayElement.onclick = () => {
                    this.selectDate(dateString);
                };
            }
            
            // Highlight today
            const todayFormatted = this.formatDateForComparison(today);
            if (dateString === todayFormatted) {
                dayElement.classList.add('today');
            }
            
            grid.appendChild(dayElement);
        }
        
        calendar.innerHTML = '';
        calendar.appendChild(header);
        calendar.appendChild(grid);
    }

    // Navigation functions
    previousMonth() {
        if (this.currentMonth === 0) {
            this.currentMonth = 11;
            this.currentYear--;
        } else {
            this.currentMonth--;
        }
        this.generateCalendar(this.currentMonth, this.currentYear);
    }

    nextMonth() {
        if (this.currentMonth === 11) {
            this.currentMonth = 0;
            this.currentYear++;
        } else {
            this.currentMonth++;
        }
        this.generateCalendar(this.currentMonth, this.currentYear);
    }

    goToToday() {
        const today = new Date();
        this.currentMonth = today.getMonth();
        this.currentYear = today.getFullYear();
        this.generateCalendar(this.currentMonth, this.currentYear);
    }

    selectDate(dateString) {
        const checkinInput = document.getElementById('checkin');
        checkinInput.value = dateString;
        
        // Hide any previous warnings
        this.hideDateWarning();
        
        // Scroll to form
        document.getElementById('booking-form').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }

    validateDate() {
        const checkinInput = document.getElementById('checkin');
        const dateError = document.getElementById('date-error');
        const selectedDate = checkinInput.value;
        
        if (!selectedDate) {
            dateError.textContent = 'Please select a check-in date';
            dateError.style.display = 'block';
            return false;
        }
        
        const selectedDateFormatted = selectedDate; // already YYYY-MM-DD
        
        if (this.unavailableDates.includes(selectedDateFormatted)) {
            if (this.bookedDates.includes(selectedDateFormatted)) {
                this.showDateWarning('This date is already booked. Please choose another date.');
            } else if (this.blockedDates[selectedDateFormatted]) {
                this.showDateWarning('This date is unavailable due to: ' + this.blockedDates[selectedDateFormatted]);
            }
            dateError.textContent = 'Selected date is not available';
            dateError.style.display = 'block';
            return false;
        }
        
        dateError.style.display = 'none';
        return true;
    }

    showDateWarning(message) {
        const warning = document.getElementById('date-warning');
        const messageSpan = document.getElementById('warning-message');
        messageSpan.textContent = message;
        warning.style.display = 'block';
    }

    hideDateWarning() {
        const warning = document.getElementById('date-warning');
        warning.style.display = 'none';
        const dateError = document.getElementById('date-error');
        dateError.style.display = 'none';
    }

    setupEventListeners() {
        // Set minimum date to today using consistent formatting
        const today = new Date();
        const todayFormatted = this.formatDateForInput(today);
        document.getElementById('checkin').min = todayFormatted;
        
        // Validate date when user changes it manually
        document.getElementById('checkin').addEventListener('change', () => {
            this.validateDate();
        });
        
        // Hide warning when user starts typing
        document.getElementById('checkin').addEventListener('focus', () => {
            this.hideDateWarning();
        });
    }
}

// Global function for form validation
function validateBooking() {
    if (!calendarManager.validateDate()) {
        return false;
    }
    
    // Add other validations here if needed
    return true;
}
