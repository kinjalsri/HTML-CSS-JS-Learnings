//logic - update time every second 
//UI - display time in HH:MM:SS format

function updateClock()
{
    const clockElement = document.getElementById('clock');
    const now = new Date();
    const hours  = now.getHours().toString().padStart(2, '0');
    const meridiem = hours >= 12 ? 'PM' : 'AM';
    const displayHours = (hours % 12 || 12).toString().padStart(2, '0'); // Convert to 12-hour format
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;
    clockElement.textContent = timeString;


}

updateClock(); // Initial call to display the clock immediatelys
setInterval(updateClock, 1000); // Update every second