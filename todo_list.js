const add_new_task = document.querySelector("#Add_task_button");
const task_field = document.querySelector("#task_field");
const tasks_list = document.querySelector(".tasks_list");
const completed_task_num = document.querySelector("#completed_task_num");

console.log(add_new_task);
console.log(task_field);
console.log(tasks_list);

// حساب عدد المهام المكتملة فقط
const updateCompletedTasks = () => {
  return [...document.querySelectorAll(".tasks_list li")].filter((ele) => {
    return ele.querySelector("span").classList.contains("completed");
  }).length;
};

// تحديث العداد في HTML
const displayCompletedTasks = () => {
  completed_task_num.textContent = updateCompletedTasks();
};

// عرض العداد عند تحميل الصفحة
displayCompletedTasks();

add_new_task.addEventListener("click", () => {
  const txt = task_field.value.trim();

  if (txt === "") {
    console.log("please add value");
  } else {
    const element = document.createElement("li");

    const txt_span = document.createElement("span");
    txt_span.textContent = txt;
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
    });

    // تغيير حالة المهمة
    txt_span.addEventListener("click", () => {
      txt_span.classList.toggle("completed");
      displayCompletedTasks();
    });

    task_field.value = "";

    // تحديث العداد بعد الإضافة
    displayCompletedTasks();
  }
});
