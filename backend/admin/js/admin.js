const API = "../api/";
const LIST_FIELDS = ["facilities", "featured_programs", "achievements"];

const loginView = document.getElementById("login-view");
const appView = document.getElementById("app-view");
const rowsEl = document.getElementById("school-rows");
const formCard = document.getElementById("form-card");
const schoolForm = document.getElementById("school-form");
const statusEl = document.getElementById("status");

let schools = [];
let editingId = null;

function request(url, method, body) {
  const options = { method: method, credentials: "same-origin", headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  return fetch(API + url, options).then(function (res) {
    return res.json().catch(function () { return {}; }).then(function (data) {
      if (!res.ok) {
        const err = new Error(data.error || "Permintaan gagal (" + res.status + ").");
        err.status = res.status;
        throw err;
      }
      return data;
    });
  });
}

function showLogin() {
  appView.hidden = true;
  loginView.hidden = false;
}

function showApp() {
  loginView.hidden = true;
  appView.hidden = false;
  loadSchools();
}

function loadSchools() {
  statusEl.textContent = "Memuat data...";
  request("schools.php", "GET").then(function (res) {
    schools = res.data;
    statusEl.textContent = schools.length + " sekolah.";
    renderRows();
  }).catch(function (err) { statusEl.textContent = err.message; });
}

function cell(text) {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
}

function renderRows() {
  rowsEl.textContent = "";
  schools.forEach(function (s) {
    const tr = document.createElement("tr");
    [s.school_id, s.school_name, s.education_level, s.school_status, s.accreditation, s.district]
      .forEach(function (v) { tr.appendChild(cell(v)); });

    const actions = document.createElement("td");
    const edit = document.createElement("button");
    edit.className = "btn small";
    edit.textContent = "Ubah";
    edit.addEventListener("click", function () { openForm(s); });
    const del = document.createElement("button");
    del.className = "btn small danger";
    del.textContent = "Hapus";
    del.addEventListener("click", function () { removeSchool(s); });
    actions.append(edit, " ", del);
    tr.appendChild(actions);
    rowsEl.appendChild(tr);
  });
}

function openForm(school) {
  editingId = school ? school.school_id : null;
  document.getElementById("form-title").textContent = school ? "Ubah Sekolah" : "Tambah Sekolah";
  document.getElementById("form-error").textContent = "";
  schoolForm.reset();
  if (school) {
    Array.from(schoolForm.elements).forEach(function (el) {
      if (!el.name) return;
      if (el.type === "checkbox") {
        el.checked = !!school[el.name];
      } else if (LIST_FIELDS.indexOf(el.name) !== -1) {
        el.value = (school[el.name] || []).join("\n");
      } else if (school[el.name] !== undefined) {
        el.value = school[el.name];
      }
    });
  }
  schoolForm.elements.school_id.readOnly = !!school;
  formCard.hidden = false;
  formCard.scrollIntoView({ behavior: "smooth" });
}

function collectForm() {
  const data = {};
  Array.from(schoolForm.elements).forEach(function (el) {
    if (!el.name) return;
    data[el.name] = el.type === "checkbox" ? el.checked : el.value;
  });
  return data;
}

function removeSchool(school) {
  if (!confirm('Hapus "' + school.school_name + '"?')) return;
  request("admin_schools.php?id=" + encodeURIComponent(school.school_id), "DELETE")
    .then(loadSchools)
    .catch(function (err) { statusEl.textContent = err.message; });
}

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const f = e.target;
  request("auth.php?action=login", "POST", { username: f.username.value, password: f.password.value })
    .then(function () { f.password.value = ""; showApp(); })
    .catch(function (err) { document.getElementById("login-error").textContent = err.message; });
});

document.getElementById("btn-logout").addEventListener("click", function () {
  request("auth.php?action=logout", "POST", {}).then(showLogin);
});
document.getElementById("btn-new").addEventListener("click", function () { openForm(null); });
document.getElementById("btn-cancel").addEventListener("click", function () { formCard.hidden = true; });

schoolForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const call = editingId
    ? request("admin_schools.php?id=" + encodeURIComponent(editingId), "PUT", collectForm())
    : request("admin_schools.php", "POST", collectForm());
  call.then(function () {
    formCard.hidden = true;
    loadSchools();
  }).catch(function (err) {
    document.getElementById("form-error").textContent = err.message;
  });
});

request("auth.php", "GET").then(function (s) {
  if (s.logged_in) showApp(); else showLogin();
}).catch(function () { showLogin(); });
