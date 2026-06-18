'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
// const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
// const modalContainer = document.querySelector("[data-modal-container]");
// const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
// const overlay = document.querySelector("[data-overlay]");

// // modal variable
// const modalImg = document.querySelector("[data-modal-img]");
// const modalTitle = document.querySelector("[data-modal-title]");
// const modalText = document.querySelector("[data-modal-text]");

// // modal toggle function
// const testimonialsModalFunc = function () {
//   modalContainer.classList.toggle("active");
//   overlay.classList.toggle("active");
// }

// // add click event to all modal items
// for (let i = 0; i < testimonialsItem.length; i++) {

//   testimonialsItem[i].addEventListener("click", function () {

//     modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
//     modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
//     modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
//     modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

//     testimonialsModalFunc();

//   });

// }

// // add click event to modal close button
// modalCloseBtn.addEventListener("click", testimonialsModalFunc);
// overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// project detail variables
const projectsSection = document.querySelector("[data-projects-section]");
const projectListView = document.querySelector("[data-project-list-view]");
const projectDetail = document.querySelector("[data-project-detail]");
const projectOpenBtns = document.querySelectorAll("[data-project-open]");
const projectCloseBtn = document.querySelector("[data-project-close]");
const projectDetailTitle = document.querySelector("[data-project-detail-title]");
const projectDetailCategory = document.querySelector("[data-project-detail-category]");
const projectDetailDescription = document.querySelector("[data-project-detail-description]");
const projectDetailLink = document.querySelector("[data-project-detail-link]");
const projectDetailDocument = document.querySelector("[data-project-detail-document]");
const projectDetailVideo = document.querySelector("[data-project-detail-video]");

const setProjectAction = function (detailLink, sourceLink) {
  const href = sourceLink ? sourceLink.getAttribute("href") : "#";
  detailLink.setAttribute("href", href || "#");

  if (href && href !== "#") {
    detailLink.setAttribute("target", "_blank");
    detailLink.setAttribute("rel", "noopener noreferrer");
  } else {
    detailLink.removeAttribute("target");
    detailLink.removeAttribute("rel");
  }

  detailLink.classList.toggle("disabled", !href || href === "#");
}

const openProjectDetail = function (projectCard) {
  const projectActions = projectCard.querySelectorAll(".project-action-link");

  projectDetailTitle.innerText = projectCard.querySelector("[data-project-open]").innerText;
  projectDetailCategory.innerText = projectCard.querySelector(".project-category").innerText;
  projectDetailDescription.innerText = projectCard.dataset.projectDescription;

  setProjectAction(projectDetailLink, projectActions[0]);
  setProjectAction(projectDetailDocument, projectActions[1]);
  setProjectAction(projectDetailVideo, projectActions[2]);

  projectListView.hidden = true;
  projectDetail.hidden = false;
  projectsSection.classList.add("detail-active");
  window.scrollTo(0, 0);
}

const closeProjectDetail = function () {
  projectDetail.hidden = true;
  projectListView.hidden = false;
  projectsSection.classList.remove("detail-active");
}

for (let i = 0; i < projectOpenBtns.length; i++) {
  projectOpenBtns[i].addEventListener("click", function () {
    openProjectDetail(this.closest(".project-card"));
  });
}

projectCloseBtn.addEventListener("click", closeProjectDetail);



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

    if (projectDetail && !projectDetail.hidden) closeProjectDetail();

  });
}
