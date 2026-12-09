const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const progress = document.getElementById("progress");

// Get today's date
function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Load saved habits
let habits = JSON.parse(localStorage.getItem("habits")) || [];

// Save habits
function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

// Display habits
function displayHabits() {
    habitList.innerHTML = "";

    const today = getToday();

    habits.forEach((habit, index) => {
        const isCompleted = habit.completed.includes(today);

        const habitDiv = document.createElement("div");
        habitDiv.className = "habit";

        if (isCompleted) {
            habitDiv.classList.add("completed");
        }

        const name = document.createElement("span");
        name.textContent = habit.name;

        const completeButton = document.createElement("button");
        completeButton.textContent = isCompleted ? "Completed ✓" : "Complete";

        completeButton.addEventListener("click", () => {
            toggleHabit(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {
            deleteHabit(index);
        });

        habitDiv.append(name, completeButton, deleteButton);
        habitList.appendChild(habitDiv);
    });

    updateProgress();
}

// Add a new habit
habitForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const habitName = habitInput.value.trim();

    if (habitName === "") return;

    habits.push({
        name: habitName,
        completed: []
    });

    saveHabits();
    displayHabits();

    habitInput.value = "";
});

// Complete or undo a habit
function toggleHabit(index) {
    const today = getToday();

    const completed = habits[index].completed;

    if (completed.includes(today)) {
        habits[index].completed =
            completed.filter(date => date !== today);
    } else {
        habits[index].completed.push(today);
    }

    saveHabits();
    displayHabits();
}

// Delete a habit
function deleteHabit(index) {
    habits.splice(index, 1);

    saveHabits();
    displayHabits();
}

// Update progress
function updateProgress() {
    const today = getToday();

    const total = habits.length;

    const completed = habits.filter(habit =>
        habit.completed.includes(today)
    ).length;

    progress.textContent = `${completed} / ${total}`;
}

// Initial display
displayHabits();
