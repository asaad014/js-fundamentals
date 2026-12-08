const add_new_task = document.querySelector("#Add_task_button");
const task_field = document.querySelector("#task_field");
const tasks_list = document.querySelector(".tasks_list");
const completed_task_num = document.querySelector("#completed_task_num");

// حفظ المهام في LocalStorage
const saveTasks = () => {
  const tasks = [...tasks_list.querySelectorAll("li")].map((ele) => {
    const txt_span = ele.querySelector("span");

    return {
      text: txt_span.textContent,
      completed: txt_span.classList.contains("completed"),
    };
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// حساب عدد المهام المكتملة
const updateCompletedTasks = () => {
  return [...tasks_list.querySelectorAll("li")].filter((ele) => {
    return ele.querySelector("span").classList.contains("completed");
  }).length;
};

// تحديث العداد في HTML
const displayCompletedTasks = () => {
  completed_task_num.textContent = updateCompletedTasks();
};

// إنشاء مهمة جديدة
const createTask = (text, completed = false) => {
  const element = document.createElement("li");

  const txt_span = document.createElement("span");
  txt_span.textContent = text;

  if (completed) {
    txt_span.classList.add("completed");
  }

  element.appendChild(txt_span);

  const delete_button = document.createElement("button");
  delete_button.textContent = "Delete";
  delete_button.classList.add("delete");

  element.appendChild(delete_button);
  tasks_list.appendChild(element);

  // حذف المهمة
  delete_button.addEventListener("click", () => {
    element.remove();
    displayCompletedTasks();
    saveTasks();
  });

  // تغيير حالة المهمة
  txt_span.addEventListener("click", () => {
    txt_span.classList.toggle("completed");
    displayCompletedTasks();
    saveTasks();
  });
};

// استرجاع المهام المحفوظة
const loadTasks = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach((task) => {
    createTask(task.text, task.completed);
  });

  displayCompletedTasks();
};

// تحميل المهام عند فتح الصفحة
loadTasks();

// إضافة مهمة جديدة
add_new_task.addEventListener("click", () => {
  const txt = task_field.value.trim();

  if (txt === "") {
    console.log("please add value");
    return;
  }

  createTask(txt);

  task_field.value = "";

  displayCompletedTasks();
  saveTasks();
});
