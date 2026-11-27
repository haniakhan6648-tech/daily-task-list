var myNotes = [];

function showNotes() {
  var ul = document.getElementById("itemList");
  ul.innerHTML = "";

  for (var i = 0; i < myNotes.length; i++) {
    ul.innerHTML +=
      "<li>" +
      (i + 1) + ". " + myNotes[i] +
      "<button class='btn remove-btn' onclick='removeNote(" + i + ")'>Delete</button>" +
      "<button class='btn update-btn' onclick='updateNote(" + i + ")'>Edit</button>" +
      "</li>";
  }

  console.log("Task List:", myNotes);
}

// add task
function addNote() {
  var input = document.getElementById("noteInput");
  var text = input.value;

  if (text == "") {
    alert("Please enter a task!");
  } else {
    myNotes.push(text);
    console.log("Added:", text);
    input.value = "";
    showNotes();
  }
}

// add from console
function createNote(text) {
  myNotes.push(text);
  console.log("Added:", text);
  showNotes();
}

// edit task
function updateNote(i, consoleText) {
  var updated;

  if (consoleText != undefined) {
    updated = consoleText;
  } else {
    updated = prompt("Edit your task:", myNotes[i]);
  }

  if (updated != null && updated != "") {
    console.log("Edited:", myNotes[i], "to", updated);
    myNotes[i] = updated;
    showNotes();
  }
}

// delete task
function removeNote(i) {
  console.log("Deleted:", myNotes[i]);
  myNotes.splice(i, 1);
  showNotes();
}

// reset list
function clearAll() {
  myNotes = [];
  console.log("List Reset!");
  showNotes();
}
