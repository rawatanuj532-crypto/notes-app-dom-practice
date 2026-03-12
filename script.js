let createNotes = document.querySelector('.create-btn');
let mainContainer = document.querySelector('.main-container');

createNotes.addEventListener('click', function () {

    let notesContainer = document.createElement("div");
    let Text = document.createElement("p");
    let deletebtn = document.createElement("button");


    notesContainer.classList.add('notes-container');
    Text.classList.add('notes-input');

    deletebtn.textContent = "Delete";
    deletebtn.classList.add('delete-btn');
    notesContainer.appendChild(deletebtn);

    Text.setAttribute("contenteditable", "true");

    mainContainer.appendChild(notesContainer).appendChild(Text);

    deletebtn.addEventListener('click', function () {

        notesContainer.remove();
        Notes = Notes.filter(n => n.id !== id);
        localStorage.setItem("notes", JSON.stringify(Notes));

    })

})

