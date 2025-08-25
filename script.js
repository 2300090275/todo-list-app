document.addEventListener("DOMContentLoaded", () => {
    const weekContainer = document.getElementById("weekContainer");

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const tasks = {}; // store tasks per day

    days.forEach(day => {
        // Create day section
        const dayBox = document.createElement("div");
        dayBox.classList.add("day-box");

        const title = document.createElement("h2");
        title.textContent = day;
        dayBox.appendChild(title);

        // Input + button
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = `Add task for ${day}...`;

        const addBtn = document.createElement("button");
        addBtn.textContent = "Add";
        addBtn.classList.add("btn");

        const ul = document.createElement("ul");

        dayBox.appendChild(input);
        dayBox.appendChild(addBtn);
        dayBox.appendChild(ul);
        weekContainer.appendChild(dayBox);

        // Initialize tasks
        tasks[day] = [];

        // Render tasks
        function renderTasks() {
            ul.innerHTML = "";
            tasks[day].forEach((task, index) => {
                const li = document.createElement("li");
                li.textContent = task;

                // Delete button
                const delBtn = document.createElement("button");
                delBtn.textContent = "✖";
                delBtn.onclick = () => {
                    tasks[day].splice(index, 1);
                    renderTasks();
                };

                li.appendChild(delBtn);
                ul.appendChild(li);
            });
        }

        // Add button action
        addBtn.addEventListener("click", () => {
            const text = input.value.trim();
            if (text !== "") {
                tasks[day].push(text);
                input.value = "";
                renderTasks();
            }
        });
    });
});
