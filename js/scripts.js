const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");
const qrCodeInput = document.querySelector("#qr-form input");
const qrCodeImg = document.querySelector("#qr-code img");
const copyBtn = document.querySelector("#copy-qr");
const downloadBtn = document.querySelector("#download-qr");

// Gerar QR Code
function generateQrCode() {

  const qrCodeInputValue = qrCodeInput.value;

  if (!qrCodeInputValue) return;

  qrCodeBtn.innerText = "Gerando código...";

  qrCodeImg.src =
    `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`;

  qrCodeImg.onload = () => {

    container.classList.add("active");
    qrCodeBtn.innerText = "Código criado!";

  };

}

// Eventos

qrCodeBtn.addEventListener("click", generateQrCode);

qrCodeInput.addEventListener("keydown", (e) => {

  if (e.code === "Enter") {
    generateQrCode();
  }

});

// Limpar QR Code

qrCodeInput.addEventListener("keyup", () => {

  if (!qrCodeInput.value) {

    container.classList.remove("active");
    qrCodeBtn.innerText = "Gerar QR Code";

  }

});

// Copiar QR Code

copyBtn.addEventListener("click", async () => {

  if (!qrCodeImg.src) return;

  try {

    const response = await fetch(qrCodeImg.src);
    const blob = await response.blob();

    await navigator.clipboard.write([
      new ClipboardItem({
        [blob.type]: blob
      })
    ]);

    copyBtn.innerText = "Copiado ✔";

    setTimeout(() => {
      copyBtn.innerText = "Copiar QR Code";
    }, 2000);

  } catch (err) {

    console.error("Erro ao copiar QR Code", err);

  }

});

// BAIXAR QR CODE

downloadBtn.addEventListener("click", () => {

  if (!qrCodeImg.src) return;

  const link = document.createElement("a");

  link.href = qrCodeImg.src;
  link.download = "qrcode.png";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

});