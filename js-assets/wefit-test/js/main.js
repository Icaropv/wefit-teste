const menu = document.querySelector(".btn-group-vertical");
 if (menu) {
    
    menu.className = 'btn-group';

   
    const buttons = menu.querySelectorAll('.btn');


    buttons.forEach(button => {
      button.classList.add('mx-1', ); // 'mx-1' adds a small horizontal margin
    });
  }


const jumbotron = document.querySelector(".jumbotron");
jumbotron.classList.add("bg-secondary", "text-light", "text-right");

const learnMoreButton = document.querySelector(".jumbotron .btn");
learnMoreButton.classList.replace("btn-primary", "btn-success");




let anExistingCardTitle = document.querySelector(".card-title"); 
const cardsRow = anExistingCardTitle.closest(".row");


const cardMap = {};
const allCardColumns = cardsRow.querySelectorAll(".col-lg-3");

allCardColumns.forEach(column => {
  const title = column.querySelector(".card-title").textContent.trim();
  cardMap[title] = column; 
});

const desiredOrder = ['Natureza', 'Animais', 'Pessoas', 'Tecnologia'];


desiredOrder.forEach(title => {
  const cardElement = cardMap[title];
  cardsRow.appendChild(cardElement);
});

const animaisCard = cardMap["Animais"];
const animaisButton = animaisCard.querySelector(".btn");
animaisButton.classList.replace("btn-primary", "btn-success");


const listGroup = document.querySelector(".list-group");

const firstListItem = document.querySelector(".list-group-item.active");
firstListItem.classList.remove("active");

const fourthItem = document.createElement("li");
fourthItem.className = "list-group-item active";
fourthItem.textContent = "Quarto item";
listGroup.appendChild(fourthItem);

const fifthItem = document.createElement("li");
fifthItem.className = "list-group-item";
fifthItem.textContent = "Quinto item";
listGroup.appendChild(fifthItem);