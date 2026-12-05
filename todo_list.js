const add_new_task = document.querySelector("#Add_task_button");
const task_field = document.querySelector("#task_field");
const tasks_list = document.querySelector(".tasks_list");

console.log(add_new_task);
console.log(task_field);
console.log(tasks_list);

add_new_task.addEventListener("click", () => {
  const txt = task_field.value.trim();
  if (txt === "") {
    console.log("please add value");
  } else {
    const element = document.createElement("li");

    const txt_span = document.createElement("span");
    txt_span.textContent = txt;
    element.appendChild(txt_span)
    tasks_list.appendChild(element);

    const delete_button = document.createElement("button");
    delete_button.textContent = "Delete";
    delete_button.classList.add("delete");
    element.appendChild(delete_button);

    delete_button.addEventListener("click", (event) => {
      event.stopPropagation();
      delete_button.parentElement.remove();
    });

    element.addEventListener("click", () => {
      txt_span.classList.toggle("completed");
      console.log("hello");
    });
    task_field.value = "";
  }
});
