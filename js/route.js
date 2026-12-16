const routeForm = document.getElementById('route-form');
const requiredFields = routeForm.querySelectorAll('textarea[required]');
const successDialog = document.getElementById('route-success');
const errorDialog = document.getElementById('route-error');

requiredFields.forEach((field) => {
  field.addEventListener('keydown', (event) => {
    if (event.isComposing) {
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      field.blur();
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
    }
  });
});

function isOutsideEditingField(event) {
  const activeField = document.activeElement;
  return Array.from(requiredFields).includes(activeField) && event.target !== activeField;
}

document.addEventListener('pointerdown', (event) => {
  if (isOutsideEditingField(event)) {
    event.preventDefault();
  }
}, true);

document.addEventListener('click', (event) => {
  if (isOutsideEditingField(event)) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);

routeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const allFieldsFilled = Array.from(requiredFields).every((field) => {
    return field.value.trim().length > 0;
  });

  const dialog = allFieldsFilled ? successDialog : errorDialog;
  dialog.showModal();
});

document.querySelectorAll('.route-dialog').forEach((dialog) => {
  const closeButton = dialog.querySelector('.route-dialog-close');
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