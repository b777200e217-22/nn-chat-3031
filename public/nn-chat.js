'use strict';

// 一番下を表示
window.addEventListener('load', () => {
  window.scrollTo(0, document.body.scrollHeight);
});

// フォーム取得
const formElement = document.forms['message-form'];
const textareaElement = formElement.elements['content'];

// EnterキーとCtrlキー（Macの場合はCommandキー）で送信
textareaElement.addEventListener('keydown', (event) => {
  if (isPressedSubmitKey(event)) {
    event.preventDefault();
    formElement.requestSubmit();
  }
});

// 送信キー判定
function isPressedSubmitKey(event) {
  return event.key === 'Enter' && (event.ctrlKey || event.metaKey);
}

// 画像プレビュー
const imageInput = document.getElementById('image-input');
const previewContainer = document.getElementById('image-preview-container');
const imagePreview = document.getElementById('image-preview');
const removeImageButton = document.getElementById('remove-image');

let currentImageUrl = null;

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];

  // 古いプレビューを破棄
  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = null;
  }

  if (!file) {
    previewContainer.classList.add('d-none');
    return;
  }

  // 画像形式の確認
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp'
  ];

  if (!allowedTypes.includes(file.type)) {
    alert('JPEG、PNG、GIF、WebP形式の画像を選択してください。');
    imageInput.value = '';
    previewContainer.classList.add('d-none');
    return;
  }

  // 5MB制限
  if (file.size > 5 * 1024 * 1024) {
    alert('画像は5MB以下にしてください。');
    imageInput.value = '';
    previewContainer.classList.add('d-none');
    return;
  }

  // プレビュー表示
  currentImageUrl = URL.createObjectURL(file);
  imagePreview.src = currentImageUrl;
  previewContainer.classList.remove('d-none');
});

// 画像取り消し
removeImageButton.addEventListener('click', () => {
  imageInput.value = '';

  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = null;
  }

  imagePreview.removeAttribute('src');
  previewContainer.classList.add('d-none');
});

// ページを離れるときにURLを解放
window.addEventListener('beforeunload', () => {
  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
  }
});

// ツールチップの有効化
const tooltipTriggerElements =
  document.querySelectorAll('[data-bs-toggle="tooltip"]');

tooltipTriggerElements.forEach((tooltipTriggerElement) => {
  new bootstrap.Tooltip(tooltipTriggerElement);
});
