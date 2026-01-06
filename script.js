function openModal(title, body) {
  modalTitle.innerText = title;
  modalBody.innerText = body;

  overlay.style.display = "block";
  modal.style.display = "block";

  setTimeout(() => modal.classList.add("show"), 10);
}

function closeModal() {
  modal.classList.remove("show");

  setTimeout(() => {
    modal.style.display = "none";
    overlay.style.display = "none";
  }, 200);
}
