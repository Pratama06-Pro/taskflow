
// MENGAMBIL ELEMEN HTML

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const doneCount = document.getElementById("doneCount");

// MENGAMBIL DATA YANG TERSIMPAN

let tasks = JSON.parse(
    localStorage.getItem("myTasks")
) || [];

// MENYIMPAN DATA

function saveTasks() {
    localStorage.setItem(
        "myTasks",
        JSON.stringify(tasks)
    );
}

// MENAMPILKAN DAFTAR TUGAS

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.name;
        text.className = "task-text";

        if (task.completed) {
            text.classList.add("completed");
        }

        // MENANDAI TUGAS SELESAI

        text.addEventListener("click", () => {
            task.completed = !task.completed;

            saveTasks();
            renderTasks();
        });

        // TOMBOL HAPUS

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            renderTasks();

        });

        li.appendChild(text);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    // MENGHITUNG JUMLAH TUGAS

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    taskCount.textContent = tasks.length + " tugas";

    doneCount.textContent = completedTasks + " selesai";
}

// MENAMBAHKAN TUGAS

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Silakan masukkan nama tugas!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();

}

// KLIK TOMBOL TAMBAH

addButton.addEventListener("click", addTask);

// MENEKAN ENTER UNTUK MENAMBAHKAN TUGAS

taskInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        addTask();
    }

});

// MENAMPILKAN DATA SAAT WEBSITE DIBUKA

renderTasks();
