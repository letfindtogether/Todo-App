const inputfield = document.querySelector('#taskInput');
const addbtn = document.querySelector('#addBtn');
const selectlist = document.querySelector('#taskList');


addbtn.addEventListener('click' , AddTask)

function AddTask(){
  let userValue = inputfield.value.trim();
  if(userValue === ""){
    return;
  } else{
      const newlistItem = document.createElement("li");
      const btn = document.createElement('button');
      const edit = document.createElement('button');
      newlistItem.textContent = userValue;
      btn.textContent = 'delete';
      edit.textContent = 'edit';
      newlistItem.append(btn);
      newlistItem.append(edit);
      selectlist.appendChild(newlistItem);
      inputfield.value ="";

      btn.addEventListener('click' , ()=>{
       newlistItem.remove();
      });

      edit.addEventListener('click' , ()=>{
      let input = document.createElement("input");
      input.value = newlistItem.firstChild.textContent || newlistItem.textContent;
      newlistItem.textContent = "";
      newlistItem.append(input);
      newlistItem.append(edit);
      newlistItem.append(btn);
      input.focus();

      input.addEventListener('keypress' ,(e)=>{
         if(e.key === 'Enter'){
          const updateValue = input.value.trim();
          if(updateValue !== ""){
            newlistItem.textContent = updateValue;
            newlistItem.appendChild(edit);
            newlistItem.appendChild(btn);
          } else{
            newlistItem.textContent = newlistItem.textContent;
            newlistItem.appendChild(edit);
            newlistItem.append(btn);
          }
         }
      })


      })
  }
}


