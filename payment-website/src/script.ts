type PaymentCategory = "Digital Bank" | "E-Wallet" | "Bank Transfer";

interface PaymentMethod {
  id: string;
  name: string;
  category: PaymentCategory;
  accountHolder: string;
  accountNumber: string;
  typeLabel: "Nama Bank" | "Jenis";
  typeValue: string;
  numberLabel: "Nomor Rekening" | "Nomor Tujuan";
  logoImage: string;
  logoSvg: string;
}

/**
 * Data metode pembayaran (placeholder — mudah diganti dengan data rekening asli).
 * Taruh file gambar logo di folder assets/logos/ sesuai path pada `logoImage`.
 */
const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "seabank",
    name: "SeaBank",
    category: "Digital Bank",
    accountHolder: "M.Ravi Achyar",
    accountNumber: "901702365716",
    typeLabel: "Nama Bank",
    typeValue: "SeaBank",
    numberLabel: "Nomor Rekening",
    logoImage: "assets/logos/seabank.png",
    logoSvg: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#FF6B00"/>
        <path d="M12 24.5C14.5 26.8 18.5 27.5 22.5 26.5C25.5 25.7 28 23.8 28 21.3C28 18.8 25.5 17.8 21.5 17.3L18.5 16.9C16.3 16.6 15.2 16 15.2 14.9C15.2 13.7 16.7 12.8 19.2 12.8C21.8 12.8 24 13.7 25.8 15" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: "dana",
    name: "DANA",
    category: "E-Wallet",
    accountHolder: "M.Ravi Achyar",
    accountNumber: "082244782282",
    typeLabel: "Jenis",
    typeValue: "E-Wallet",
    numberLabel: "Nomor Tujuan",
    logoImage: "assets/logos/dana.png",
    logoSvg: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#118EEA"/>
        <path d="M10 17.5C13.2 15.5 16.8 15.5 20 17.5C23.2 19.5 26.8 19.5 30 17.5V22.5C26.8 24.5 23.2 24.5 20 22.5C16.8 20.5 13.2 20.5 10 22.5V17.5Z" fill="#FFFFFF"/>
      </svg>
    `,
  },
  {
    id: "gopay",
    name: "GoPay",
    category: "E-Wallet",
    accountHolder: "M.Ravi Achyar",
    accountNumber: "082244782282",
    typeLabel: "Jenis",
    typeValue: "E-Wallet",
    numberLabel: "Nomor Tujuan",
    logoImage: "assets/logos/gopay.png",
    logoSvg: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#00AED6"/>
        <rect x="10" y="13" width="20" height="14" rx="4" fill="#FFFFFF"/>
        <circle cx="24.5" cy="20" r="2.2" fill="#00AED6"/>
      </svg>
    `,
  },
  {
    id: "shopeepay",
    name: "ShopeePay",
    category: "E-Wallet",
    accountHolder: "M.Ravi Achyar",
    accountNumber: "082244782282",
    typeLabel: "Jenis",
    typeValue: "E-Wallet",
    numberLabel: "Nomor Tujuan",
    logoImage: "assets/logos/shopeepay.png",
    logoSvg: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#EE4D2D"/>
        <path d="M15.5 15.5C15.5 13 17.5 11 20 11C22.5 11 24.5 13 24.5 15.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="11.5" y="15.5" width="17" height="13.5" rx="3" fill="#FFFFFF"/>
        <path d="M17.5 24.2C18.3 25 19.5 25.3 20.7 25C21.8 24.7 22.5 24 22.5 23.1C22.5 22.2 21.7 21.8 20.2 21.6C18.6 21.4 17.8 20.9 17.8 20C17.8 19.1 18.6 18.5 19.8 18.5C20.9 18.5 21.7 18.9 22.2 19.4" stroke="#EE4D2D" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: "bri",
    name: "BRI",
    category: "Bank Transfer",
    accountHolder: "M.Ravi Achyar",
    accountNumber: "6130 0102 5838 530",
    typeLabel: "Nama Bank",
    typeValue: "Bank Rakyat Indonesia (BRI)",
    numberLabel: "Nomor Rekening",
    logoImage: "assets/logos/bri.svg",
    logoSvg: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#00529C"/>
        <text x="20" y="24" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.05em">BRI</text>
      </svg>
    `,
  },
];

let selectedMethod: PaymentMethod | null = null;
let copyResetTimeout: number | undefined;
let toastHideTimeout: number | undefined;

function getRequiredElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Elemen dengan id "${id}" tidak ditemukan.`);
  }
  return el as T;
}

const recipientAvatarImgEl = getRequiredElement<HTMLImageElement>("recipient-avatar-img");
const recipientAvatarFallbackEl = getRequiredElement<HTMLElement>("recipient-avatar-fallback");
const methodsGridEl = getRequiredElement<HTMLDivElement>("payment-methods-grid");
const emptySectionEl = getRequiredElement<HTMLElement>("payment-empty-section");
const detailSectionEl = getRequiredElement<HTMLElement>("payment-detail-section");
const detailLogoEl = getRequiredElement<HTMLDivElement>("detail-logo");
const detailMethodNameEl = getRequiredElement<HTMLHeadingElement>("detail-method-name");
const detailAccountHolderEl = getRequiredElement<HTMLSpanElement>("detail-account-holder");
const detailNumberLabelEl = getRequiredElement<HTMLSpanElement>("detail-number-label");
const detailAccountNumberEl = getRequiredElement<HTMLParagraphElement>("detail-account-number");
const copyButtonEl = getRequiredElement<HTMLButtonElement>("copy-button");
const copyButtonTextEl = getRequiredElement<HTMLSpanElement>("copy-button-text");
const copyIconEl = getRequiredElement<HTMLElement>("copy-icon");
const checkIconEl = getRequiredElement<HTMLElement>("check-icon");
const toastEl = getRequiredElement<HTMLDivElement>("toast");
const toastMessageEl = getRequiredElement<HTMLSpanElement>("toast-message");

function setupProfileAvatarFallback(): void {
  const showFallback = (): void => {
    recipientAvatarImgEl.hidden = true;
    recipientAvatarFallbackEl.hidden = false;
  };

  recipientAvatarImgEl.addEventListener("error", showFallback);

  if (recipientAvatarImgEl.complete && recipientAvatarImgEl.naturalWidth === 0) {
    showFallback();
  }
}

function renderMethodLogo(container: HTMLElement, method: PaymentMethod): void {
  container.innerHTML = "";
  const img = document.createElement("img");
  img.src = method.logoImage;
  img.alt = `Logo ${method.name}`;
  img.className = method.logoImage.endsWith(".svg")
    ? "method-logo-img is-contain"
    : "method-logo-img";
  img.addEventListener("error", () => {
    container.innerHTML = method.logoSvg;
  });
  container.appendChild(img);
}

function renderPaymentMethods(): void {
  const fragment = document.createDocumentFragment();

  PAYMENT_METHODS.forEach((method) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "method-card";
    card.dataset.methodId = method.id;
    card.setAttribute("role", "radio");
    card.setAttribute("aria-checked", "false");

    card.innerHTML = `
      <span class="method-logo" aria-hidden="true"></span>
      <span class="method-meta">
        <span class="method-name">${method.name}</span>
        <span class="method-category">${method.category}</span>
      </span>
      <span class="method-check" aria-hidden="true">
        <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5 6.25L4.75 8.5L9.5 3.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    `;

    const logoContainer = card.querySelector<HTMLElement>(".method-logo");
    if (logoContainer) {
      renderMethodLogo(logoContainer, method);
    }

    card.addEventListener("click", () => selectPaymentMethod(method));
    fragment.appendChild(card);
  });

  methodsGridEl.appendChild(fragment);
}

function selectPaymentMethod(method: PaymentMethod): void {
  selectedMethod = method;

  // Perbarui status highlight pada semua card
  const cards = methodsGridEl.querySelectorAll<HTMLButtonElement>(".method-card");
  cards.forEach((card) => {
    const isCurrent = card.dataset.methodId === method.id;
    card.classList.toggle("is-selected", isCurrent);
    card.setAttribute("aria-checked", String(isCurrent));
  });

  // Reset status tombol copy saat berpindah metode
  resetCopyButtonState();

  // Isi detail pembayaran
  renderMethodLogo(detailLogoEl, method);
  detailMethodNameEl.textContent = method.name;
  detailAccountHolderEl.textContent = `a.n. ${method.accountHolder}`;
  detailNumberLabelEl.textContent = method.numberLabel;
  detailAccountNumberEl.textContent = method.accountNumber;
  copyButtonEl.setAttribute("aria-label", `Salin ${method.numberLabel.toLowerCase()} ${method.name}`);

  // Sembunyikan placeholder & tampilkan detail pembayaran dengan animasi halus
  emptySectionEl.hidden = true;
  detailSectionEl.hidden = false;
  detailSectionEl.classList.remove("is-visible");
  void detailSectionEl.offsetWidth;
  detailSectionEl.classList.add("is-visible");
}

function resetCopyButtonState(): void {
  if (copyResetTimeout !== undefined) {
    window.clearTimeout(copyResetTimeout);
    copyResetTimeout = undefined;
  }
  copyButtonEl.classList.remove("is-copied");
  copyButtonTextEl.textContent = "Copy";
  copyIconEl.hidden = false;
  checkIconEl.hidden = true;
}

function showCopiedState(): void {
  if (copyResetTimeout !== undefined) {
    window.clearTimeout(copyResetTimeout);
  }
  copyButtonEl.classList.add("is-copied");
  copyButtonTextEl.textContent = "Copied!";
  copyIconEl.hidden = true;
  checkIconEl.hidden = false;

  copyResetTimeout = window.setTimeout(() => {
    resetCopyButtonState();
  }, 2000);
}

function showToast(message: string, isError = false): void {
  if (toastHideTimeout !== undefined) {
    window.clearTimeout(toastHideTimeout);
  }

  toastMessageEl.textContent = message;
  toastEl.classList.toggle("is-error", isError);
  toastEl.hidden = false;

  // Trigger transition on next frame
  window.requestAnimationFrame(() => {
    toastEl.classList.add("is-visible");
  });

  toastHideTimeout = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
    window.setTimeout(() => {
      toastEl.hidden = true;
    }, 220);
  }, 2400);
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback jika Clipboard API ditolak atau tidak tersedia di konteks saat ini
    }
  }

  // Fallback untuk browser lama atau konteks non-HTTPS
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

async function handleCopyClick(): Promise<void> {
  if (!selectedMethod) {
    return;
  }

  const cleanNumber = selectedMethod.accountNumber.replace(/\s+/g, "");
  const success = await copyTextToClipboard(cleanNumber);
  if (success) {
    showCopiedState();
    const label =
      selectedMethod.numberLabel === "Nomor Tujuan"
        ? "Nomor tujuan berhasil disalin"
        : "Nomor rekening berhasil disalin";
    showToast(label, false);
  } else {
    showToast("Gagal menyalin. Silakan salin nomor secara manual.", true);
  }
}

function init(): void {
  setupProfileAvatarFallback();
  renderPaymentMethods();
  copyButtonEl.addEventListener("click", () => {
    void handleCopyClick();
  });
}

init();
