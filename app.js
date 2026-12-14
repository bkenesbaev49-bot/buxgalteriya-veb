const accounts = [
  { code: "5010", name: "Kassadagi milliy valyuta", type: "active" },
  { code: "5110", name: "Esap-kitap esabi (bank)", type: "active" },
  { code: "6010", name: "Tamiratlawshilar ham podryadshilarga esap", type: "passive" },
  { code: "9010", name: "Onim satiwdan tusken daramat", type: "passive" }
];

const entries = [
  {
    id: 1,
    date: "2026-12-01",
    debit: "5110",
    credit: "9010",
    amount: 5000000,
    desc: "Xizmet korsetiwden tusken tusim"
  },
  {
    id: 2,
    date: "2026-12-03",
    debit: "6010",
    credit: "5110",
    amount: 1500000,
    desc: "Tamiratlawshiga tolem"
  }
];

const navButtons = document.querySelectorAll(".nav-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const pageTitle = document.getElementById("page-title");

for (let i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {
    const targetTab = this.getAttribute("data-tab");

    for (let j = 0; j < navButtons.length; j++) {
      navButtons[j].classList.remove("active");
    }
    this.classList.add("active");

    for (let k = 0; k < tabPanels.length; k++) {
      if (tabPanels[k].id === "tab-" + targetTab) {
        tabPanels[k].classList.add("active");
      } else {
        tabPanels[k].classList.remove("active");
      }
    }

    if (pageTitle) {
      pageTitle.textContent = this.textContent.trim();
    }
  });
}

const accountsBody = document.getElementById("accounts-body");
const entriesBody = document.getElementById("entries-body");
const debitSelect = document.getElementById("entry-debit");
const creditSelect = document.getElementById("entry-credit");
const entryForm = document.getElementById("entry-form");
const entryMessage = document.getElementById("entry-message");
const dateInput = document.getElementById("entry-date");

if (dateInput && !dateInput.value) {
  dateInput.value = "2026-12-14";
}

function renderAccounts() {
  if (!accountsBody) return;
  accountsBody.innerHTML = "";

  for (let i = 0; i < accounts.length; i++) {
    const acc = accounts[i];
    const typeLabel = acc.type === "active" ? "Aktiv" : "Passiv";
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + acc.code + "</td>" +
      "<td>" + acc.name + "</td>" +
      "<td>" + typeLabel + "</td>";
    accountsBody.appendChild(tr);
  }
}

function fillAccountSelects() {
  if (!debitSelect || !creditSelect) return;
  debitSelect.innerHTML = "";
  creditSelect.innerHTML = "";

  for (let i = 0; i < accounts.length; i++) {
    const acc = accounts[i];
    const opt1 = document.createElement("option");
    opt1.value = acc.code;
    opt1.textContent = acc.code + " — " + acc.name;
    debitSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = acc.code;
    opt2.textContent = acc.code + " — " + acc.name;
    creditSelect.appendChild(opt2);
  }

  if (accounts.length > 1) {
    creditSelect.selectedIndex = 1;
  }
}

function renderEntries() {
  if (!entriesBody) return;
  entriesBody.innerHTML = "";

  for (let i = 0; i < entries.length; i++) {
    const item = entries[i];
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + item.date + "</td>" +
      "<td>" + item.debit + "</td>" +
      "<td>" + item.credit + "</td>" +
      "<td>" + Number(item.amount).toLocaleString("ru-RU") + "</td>" +
      "<td>" + item.desc + "</td>";
    entriesBody.appendChild(tr);
  }
}

if (entryForm) {
  entryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const dateVal = document.getElementById("entry-date").value;
    const debitVal = debitSelect.value;
    const creditVal = creditSelect.value;
    const amountVal = Number(document.getElementById("entry-amount").value);
    const descVal = document.getElementById("entry-desc").value.trim();

    if (debitVal === creditVal) {
      entryMessage.textContent = "Qátelik: Debet hám Kredit esapları birdey bolmawı kerek!";
      entryMessage.className = "message error";
      return;
    }

    if (!amountVal || amountVal <= 0) {
      entryMessage.textContent = "Qátelik: Summa 0-den úlken bolıwı kerek!";
      entryMessage.className = "message error";
      return;
    }

    entries.push({
      id: entries.length + 1,
      date: dateVal,
      debit: debitVal,
      credit: creditVal,
      amount: amountVal,
      desc: descVal
    });

    renderEntries();
    renderEntries();
    renderBalance();
    document.getElementById("entry-amount").value = "";
    document.getElementById("entry-desc").value = "";
    entryMessage.textContent = "Provodka sátti qosıldı!";
    entryMessage.className = "message success";
  });
}

renderAccounts();
fillAccountSelects();
renderEntries();

const balanceBody = document.getElementById("balance-body");

function renderBalance() {
  if (!balanceBody) return;
  balanceBody.innerHTML = "";

  for (let i = 0; i < accounts.length; i++) {
    const acc = accounts[i];
    let debitSum = 0;
    let creditSum = 0;

    for (let j = 0; j < entries.length; j++) {
      const item = entries[j];
      if (item.debit === acc.code) {
        debitSum += Number(item.amount);
      }
      if (item.credit === acc.code) {
        creditSum += Number(item.amount);
      }
    }

    const saldo =
      acc.type === "active" ? debitSum - creditSum : creditSum - debitSum;

    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + acc.code + "</td>" +
      "<td>" + acc.name + "</td>" +
      "<td>" + debitSum.toLocaleString("ru-RU") + "</td>" +
      "<td>" + creditSum.toLocaleString("ru-RU") + "</td>" +
      "<td>" + saldo.toLocaleString("ru-RU") + "</td>";
    balanceBody.appendChild(tr);
  }
}

renderBalance();

const legacyEntries = [
  {
    date: "2026-12-05",
    debit: "5010",
    credit: "9010",
    amount: 2000000,
    desc: "Eski baza: kassaga naqd túsim"
  },
  {
    date: "2026-12-06",
    debit: "6010",
    credit: "6010",
    amount: 800000,
    desc: "Qátelik: birdey esap (ótkiziledi)"
  },
  {
    date: "2026-12-07",
    debit: "5110",
    credit: "6010",
    amount: 1200000,
    desc: "Eski baza: bank arqalı tólem"
  }
];

const legacyBody = document.getElementById("legacy-body");
const runMigrationBtn = document.getElementById("run-migration-btn");
const migrationResult = document.getElementById("migration-result");
let migrationDone = false;

function renderLegacy() {
  if (!legacyBody) return;
  legacyBody.innerHTML = "";

  for (let i = 0; i < legacyEntries.length; i++) {
    const item = legacyEntries[i];
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + item.date + "</td>" +
      "<td>" + item.debit + "</td>" +
      "<td>" + item.credit + "</td>" +
      "<td>" + Number(item.amount).toLocaleString("ru-RU") + "</td>" +
      "<td>" + item.desc + "</td>";
    legacyBody.appendChild(tr);
  }
}

if (runMigrationBtn) {
  runMigrationBtn.addEventListener("click", function () {
    if (migrationDone) {
      migrationResult.textContent = "Bul paket aldın kóshirilgen.";
      migrationResult.className = "message error";
      return;
    }

    let importedCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < legacyEntries.length; i++) {
      const item = legacyEntries[i];
      if (!item.debit || !item.credit || item.debit === item.credit || Number(item.amount) <= 0) {
        skippedCount++;
        continue;
      }

      entries.push({
        id: entries.length + 1,
        date: item.date,
        debit: item.debit,
        credit: item.credit,
        amount: Number(item.amount),
        desc: item.desc
      });
      importedCount++;
    }

    migrationDone = true;
    renderEntries();
    renderBalance();

    migrationResult.textContent =
      "Migraciya tamamlandı: " + importedCount + " jazıw kóshirildi, " + skippedCount + " qáteli jazıw ótkizip jiberildi.";
    migrationResult.className = "message success";
  });
}

renderLegacy();