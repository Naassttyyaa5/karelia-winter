document.querySelectorAll('[data-dialog]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.dialog);
  
    button.addEventListener('click', () => {
      dialog.showModal();
    });
  });
  
  document.querySelectorAll('.activity-dialog').forEach((dialog) => {
    const closeButton = dialog.querySelector('.activity-dialog-close');
    let startedOnBackdrop = false;
  
    closeButton.addEventListener('click', () => {
      dialog.close();
    });
  
    dialog.addEventListener('pointerdown', (event) => {
      startedOnBackdrop = event.target === dialog;
    });
  
    dialog.addEventListener('click', (event) => {
      if (startedOnBackdrop && event.target === dialog) {
        dialog.close();
      }
  
      startedOnBackdrop = false;
    });
  });