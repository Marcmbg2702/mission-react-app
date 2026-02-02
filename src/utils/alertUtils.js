export const showAlert = (message, type = 'info', duration = 5000) => {
  if (window.alertSystem) {
    window.alertSystem.addAlert(message, type, duration);
  }
};

export const showSuccess = (message, duration = 3000) => {
  showAlert(message, 'success', duration);
};

export const showError = (message, duration = 5000) => {
  showAlert(message, 'error', duration);
};

export const showWarning = (message, duration = 5000) => {
  showAlert(message, 'warning', duration);
};

export const showInfo = (message, duration = 3000) => {
  showAlert(message, 'info', duration);
};
