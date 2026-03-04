// Make sure the DOM is loaded first
document.addEventListener("DOMContentLoaded", () => {

  // Toast button
  document.getElementById("toastBtn").addEventListener("click", () => {
    const toastElement = document.getElementById("liveToast");
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
  });

  // Alert button
  document.getElementById("alertBtn").addEventListener("click", () => {
    const alertPlaceholder = document.getElementById("alertPlaceholder");

    alertPlaceholder.innerHTML = `
      <div class="alert alert-warning alert-dismissible fade show" role="alert">
        ⚠️ This is a Bootstrap alert!
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close"
        ></button>
      </div>
    `;
  });

});