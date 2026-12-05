const add_new_task = document.querySelector("#Add_task_button");
const task_field = document.querySelector("#task_field");
const tasks_list = document.querySelector(".tasks_list");

console.log(add_new_task);
console.log(task_field);
console.log(tasks_list);

add_new_task.addEventListener("click", () => {
  const txt = task_field.value.trim();
  if ((txt === "")) {
    console.log("please add value");
  } else {
    console.log(txt);
  }
});
