// src/ui/states.js

export function showLoading(container) {
  container.textContent = '';
  const loader = document.createElement('p');
  loader.textContent = 'Loading events...';
  loader.style.textAlign = 'center';
  loader.style.padding = '40px';
  container.append(loader);
}

export function showError(container, message, onRetry) {
  container.textContent = '';
  const errorBox = document.createElement('div');
  errorBox.style.textAlign = 'center';
  errorBox.style.padding = '40px';
  errorBox.style.color = 'var(--error-700)';

  const errorText = document.createElement('p');
  errorText.textContent = message;

  const retryBtn = document.createElement('button');
  retryBtn.textContent = 'Try Again';
  retryBtn.classList.add('btn-primary');
  retryBtn.style.width = 'auto';
  retryBtn.style.marginTop = '16px';
  
  retryBtn.addEventListener('click', onRetry);

  errorBox.append(errorText, retryBtn);
  container.append(errorBox);
}

export function showEmpty(container) {
  container.textContent = '';
  const emptyMsg = document.createElement('p');
  emptyMsg.textContent = 'No events found.';
  emptyMsg.style.textAlign = 'center';
  emptyMsg.style.padding = '40px';
  container.append(emptyMsg);
}