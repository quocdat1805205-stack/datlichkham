const DB_KEY = "medicare_db_v2";
const SESSION_KEY = "medicare_session_v2";

function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDaysISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateVN(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function escapeHTML(str) {
  return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function getInitials(name) {
  const words = String(name || "MC").trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[words.length - 2][0] + words[words.length - 1][0]).toUpperCase();
}

function getDefaultDB() {
  return {
    specialties: [
      { id: 1, name: "Nội tổng quát", icon: "🩺", desc: "Khám sức khỏe định kỳ, tầm soát bệnh lý nội khoa và tư vấn phác đồ điều trị." },
      { id: 2, name: "Tim mạch", icon: "❤️", desc: "Chẩn đoán, theo dõi huyết áp, rối loạn nhịp tim và siêu âm tim chuyên sâu." },
      { id: 3, name: "Nhi khoa", icon: "🧸", desc: "Chăm sóc sức khỏe toàn diện cho trẻ sơ sinh, trẻ nhỏ và tư vấn dinh dưỡng." },
      { id: 4, name: "Tai - Mũi - Họng", icon: "👂", desc: "Nội soi, điều trị viêm xoang, viêm họng, ù tai và các bệnh hô hấp trên." },
      { id: 5, name: "Da liễu", icon: "✨", desc: "Điều trị mụn, viêm da cơ địa, dị ứng và chăm sóc phục hồi làn da." },
      { id: 6, name: "Răng - Hàm - Mặt", icon: "🦷", desc: "Khám răng tổng quát, lấy cao răng, chỉnh nha và điều trị nha chu." },
      { id: 7, name: "Thần kinh", icon: "🧠", desc: "Điều trị đau đầu, mất ngủ, rối loạn tiền đình và suy nhược thần kinh." },
      { id: 8, name: "Mắt", icon: "👁️", desc: "Đo khúc xạ, khám cận thị, điều trị viêm kết mạc và tầm soát thị lực." },
      { id: 9, name: "Cơ xương khớp", icon: "🦴", desc: "Điều trị thoái hóa khớp, đau vai gáy, chấn thương thể thao." },
      { id: 10, name: "Sản phụ khoa", icon: "🤰", desc: "Theo dõi thai kỳ, siêu âm định kỳ và chăm sóc sức khỏe phụ nữ." }
    ],
    doctors: [
      { id: 1, name: "TS. BS Nguyễn Văn Minh", specialtyId: 2, degree: "Tiến sĩ Tim mạch", experience: 15, room: "P.201 - Tầng 2", schedule: "T2 - T6 (08:00 - 16:30)", bio: "Chuyên sâu về tăng huyết áp, suy tim và can thiệp mạch vành." },
      { id: 2, name: "BS. CKII Trần Thị Lan", specialtyId: 1, degree: "Bác sĩ CKII Nội khoa", experience: 12, room: "P.102 - Tầng 1", schedule: "T2 - T7 (07:30 - 17:00)", bio: "Kinh nghiệm dày dặn trong khám sức khỏe doanh nghiệp và bệnh mạn tính." },
      { id: 3, name: "ThS. BS Phạm Hoàng Nam", specialtyId: 3, degree: "Thạc sĩ Nhi khoa", experience: 9, room: "P.105 - Tầng 1", schedule: "T2 - T6 (08:00 - 17:00)", bio: "Tận tâm, am hiểu tâm lý trẻ nhỏ và chuyên về hô hấp nhi." },
      { id: 4, name: "BS. CKI Vũ Thu Hà", specialtyId: 4, degree: "Bác sĩ CKI Tai Mũi Họng", experience: 10, room: "P.304 - Tầng 3", schedule: "T3 - T7 (08:00 - 16:30)", bio: "Chuyên nội soi Tai - Mũi - Họng không đau và điều trị viêm xoang." },
      { id: 5, name: "ThS. BS Đặng Quốc Huy", specialtyId: 7, degree: "Thạc sĩ Thần kinh", experience: 11, room: "P.308 - Tầng 3", schedule: "T2 - T6 (08:30 - 16:30)", bio: "Tư vấn chuyên sâu về mất ngủ kéo dài, đau nửa đầu và tiền đình." },
      { id: 6, name: "BS. CKI Nguyễn Hải Yến", specialtyId: 5, degree: "Bác sĩ CKI Da liễu", experience: 8, room: "P.206 - Tầng 2", schedule: "T2 - T7 (09:00 - 17:30)", bio: "Điều trị mụn chuẩn y khoa, viêm da dị ứng và phục hồi da nhạy cảm." },
      { id: 7, name: "BS. Hoàng Minh Tú", specialtyId: 6, degree: "Bác sĩ Răng Hàm Mặt", experience: 7, room: "P.109 - Tầng 1", schedule: "T2 - T6 (08:00 - 17:00)", bio: "Chuyên nha khoa thẩm mỹ, nhổ răng khôn nhẹ nhàng và nha chu." },
      { id: 8, name: "BS. CKII Lê Thị Mai", specialtyId: 9, degree: "Bác sĩ CKII Cơ xương khớp", experience: 14, room: "P.401 - Tầng 4", schedule: "T2 - T6 (07:30 - 16:00)", bio: "Điều trị thoát vị đĩa đệm, thoái hóa khớp gối và đau cổ vai gáy." }
    ],
    users: [
      {
        id: 1,
        name: "Quản trị viên MediCare",
        email: "admin@medicare.vn",
        phone: "0379086095",
        dob: "",
        address: "KCN An Dương, TP. Hải Phòng",
        password: "123456",
        role: "admin",
        status: "active",
        createdAt: getTodayISO()
      }
    ],
    appointments: [],
    reviews: [
      { id: 1, userName: "Nguyễn Minh Quân", doctorId: 1, rating: 5, comment: "Đặt lịch rất nhanh, tới nơi được vào khám đúng giờ, bác sĩ Minh tư vấn vô cùng tận tình.", date: getTodayISO() },
      { id: 2, userName: "Phạm Thị Thảo", doctorId: 2, rating: 5, comment: "Không phải xếp hàng chờ đợi như trước. Giao diện rõ ràng, dễ chọn chuyên khoa và bác sĩ.", date: getTodayISO() },
      { id: 3, userName: "Hoàng Gia Bảo", doctorId: 3, rating: 4, comment: "Bác sĩ Nam khám nhẹ nhàng, bé nhà mình hợp tác rất tốt. Sẽ tiếp tục dùng MediCare.", date: getTodayISO() }
    ],
    faqs: [
      { id: 1, question: "Tôi có cần tài khoản để đặt lịch khám không?", answer: "Bạn có thể điền trực tiếp thông tin ở trang Đặt lịch. Khi đăng nhập bằng tài khoản bệnh nhân, hệ thống sẽ lưu đầy đủ lịch sử khám và giúp bạn hủy lịch hoặc gửi đánh giá dễ dàng hơn." },
      { id: 2, question: "Sau khi đặt lịch, bao lâu thì được xác nhận?", answer: "Quản trị viên sẽ kiểm tra và cập nhật trạng thái lịch hẹn sang \"Đã xác nhận\" trong thời gian sớm nhất, thường trong vòng 15 - 30 phút giờ hành chính." },
      { id: 3, question: "Tôi có thể hủy lịch khám đã đặt không?", answer: "Có. Với các lịch hẹn đang ở trạng thái \"Chờ xác nhận\", bạn có thể vào mục Trang cá nhân → Lịch sử đặt khám và nhấn nút Hủy lịch." },
      { id: 4, question: "Tôi cần mang gì khi đến khám?", answer: "Bạn vui lòng đến trước giờ hẹn 10 phút và mang theo căn cước công dân hoặc thẻ bảo hiểm y tế (nếu có) cùng mã lịch hẹn." }
    ],
    messages: []
  };
}

let memoryDB = null;
let memorySession = null;

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const fresh = getDefaultDB();
      localStorage.setItem(DB_KEY, JSON.stringify(fresh));
      memoryDB = fresh;
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const valid =
      parsed &&
      Array.isArray(parsed.specialties) &&
      Array.isArray(parsed.doctors) &&
      Array.isArray(parsed.users) &&
      Array.isArray(parsed.appointments) &&
      Array.isArray(parsed.reviews) &&
      Array.isArray(parsed.faqs);
    if (!valid) {
      const fresh = getDefaultDB();
      localStorage.setItem(DB_KEY, JSON.stringify(fresh));
      memoryDB = fresh;
      return fresh;
    }
    if (!Array.isArray(parsed.messages)) parsed.messages = [];
    memoryDB = parsed;
    return parsed;
  } catch (e) {
    if (!memoryDB) memoryDB = getDefaultDB();
    return memoryDB;
  }
}

function saveDB(data) {
  memoryDB = data;
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  } catch (e) {
    // Lưu tạm trong bộ nhớ nếu trình duyệt chặn localStorage
  }
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!raw) return memorySession;
    const session = JSON.parse(raw);
    const db = loadDB();
    const found = db.users.find(
      (u) => Number(u.id) === Number(session.id) && u.status !== "locked"
    );
    memorySession = found || null;
    return memorySession;
  } catch (e) {
    return memorySession;
  }
}

function setCurrentUser(user, remember = true) {
  memorySession = user;
  const payload = JSON.stringify({ id: user.id, role: user.role });
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
    }
  } catch (e) {}
}

function logoutUser() {
  memorySession = null;
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch (e) {}
  showToast("Đã đăng xuất thành công.", "info");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 450);
}

function getSpecialtyById(db, id) {
  return db.specialties.find((s) => Number(s.id) === Number(id));
}

function getDoctorById(db, id) {
  return db.doctors.find((d) => Number(d.id) === Number(id));
}

function nextId(arr) {
  if (!arr.length) return 1;
  return Math.max(...arr.map((i) => Number(i.id) || 0)) + 1;
}

function statusBadge(status) {
  const map = {
    pending: { label: "Chờ xác nhận", cls: "badge-pending" },
    confirmed: { label: "Đã xác nhận", cls: "badge-confirmed" },
    cancelled: { label: "Đã hủy", cls: "badge-cancelled" },
    active: { label: "Hoạt động", cls: "badge-active" },
    locked: { label: "Đã khóa", cls: "badge-locked" }
  };
  const info = map[status] || { label: status, cls: "badge-pending" };
  return `<span class="badge ${info.cls}">${escapeHTML(info.label)}</span>`;
}

function renderStars(rating) {
  const n = Math.max(1, Math.min(5, Number(rating) || 5));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

/* ============ TOAST & CONFIRM MODAL ============ */
function ensureToastContainer() {
  let box = document.getElementById("toast-container");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast-container";
    box.className = "toast-container";
    document.body.appendChild(box);
  }
  return box;
}

function showToast(message, type = "success") {
  const box = ensureToastContainer();
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  box.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3200);
}

function openConfirmModal(title, message, onConfirm) {
  let backdrop = document.getElementById("global-confirm-modal");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "global-confirm-modal";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3 id="gcm-title"></h3>
          <button type="button" class="modal-close" id="gcm-close">×</button>
        </div>
        <p id="gcm-msg" style="color:#4b5563;"></p>
        <div class="modal-foot">
          <button type="button" class="btn btn-outline" id="gcm-cancel">Hủy</button>
          <button type="button" class="btn btn-danger" id="gcm-ok">Xác nhận</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }
  document.getElementById("gcm-title").textContent = title;
  document.getElementById("gcm-msg").textContent = message;
  backdrop.classList.add("open");

  const close = () => backdrop.classList.remove("open");
  document.getElementById("gcm-close").onclick = close;
  document.getElementById("gcm-cancel").onclick = close;
  document.getElementById("gcm-ok").onclick = () => {
    close();
    if (typeof onConfirm === "function") onConfirm();
  };
}

/* ============ HEADER / FOOTER / CHAT ============ */
function renderHeader(activePage) {
  const header = document.getElementById("site-header");
  if (!header) return;
  const user = getCurrentUser();
  const links = [
    { key: "home", label: "Trang chủ", href: "index.html" },
    { key: "services", label: "Dịch vụ", href: "dichvu.html" },
    { key: "doctors", label: "Bác sĩ", href: "bacsi.html" },
    { key: "booking", label: "Đặt lịch", href: "datlich.html" },
    { key: "about", label: "Giới thiệu", href: "gioithieu.html" },
    { key: "contact", label: "Liên hệ", href: "lienhe.html" }
  ];

  const authHtml = user
    ? `
      <div class="nav-user-menu">
        <button type="button" class="nav-user-btn" id="nav-user-toggle">
          <span class="avatar-sm">${escapeHTML(getInitials(user.name))}</span>
          <span>${escapeHTML(user.name.split(" ").slice(-2).join(" "))}</span>
        </button>
        <div class="dropdown-menu" id="nav-user-dropdown">
          ${user.role === "admin"
            ? `<a href="admin.html" class="dropdown-item">Quản trị Admin</a>
               <a href="user.html" class="dropdown-item">Giao diện Bệnh nhân</a>`
            : `<a href="user.html" class="dropdown-item">Trang bệnh nhân</a>`
          }
          <a href="datlich.html" class="dropdown-item">Đặt lịch khám mới</a>
          <button type="button" class="dropdown-item danger" id="nav-logout-btn">Đăng xuất</button>
        </div>
      </div>
    `
    : `<a href="dangnhap.html" class="btn btn-outline btn-sm">Đăng nhập</a>`;

  header.className = "navbar";
  header.innerHTML = `
    <div class="container nav-inner">
      <a href="index.html" class="brand">
        <span class="brand-mark">+</span>
        <span>MediCare</span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${links.map((l) => `<li><a href="${l.href}" class="${activePage === l.key ? "active" : ""}">${l.label}</a></li>`).join("")}
      </ul>
      <div class="nav-actions">
        ${authHtml}
        <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Menu">☰</button>
      </div>
    </div>
  `;

  const mobBtn = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  if (mobBtn && navLinks) {
    mobBtn.onclick = () => navLinks.classList.toggle("open");
  }

  const userToggle = document.getElementById("nav-user-toggle");
  const userDrop = document.getElementById("nav-user-dropdown");
  if (userToggle && userDrop) {
    userToggle.onclick = (e) => {
      e.stopPropagation();
      userDrop.classList.toggle("open");
    };
    document.addEventListener("click", () => userDrop.classList.remove("open"));
  }

  const logoutBtn = document.getElementById("nav-logout-btn");
  if (logoutBtn) logoutBtn.onclick = logoutUser;
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="brand" style="color:#fff;margin-bottom:12px;">
            <span class="brand-mark">+</span>
            <span>MediCare</span>
          </a>
          <p style="font-size:0.9rem;color:#94a3b8;">
            Hệ thống đặt lịch khám bệnh trực tuyến giúp bạn chủ động chăm sóc sức khỏe nhanh chóng, minh bạch và tiện lợi mỗi ngày.
          </p>
        </div>
        <div>
          <h4>Liên kết nhanh</h4>
          <ul>
            <li><a href="index.html">Trang chủ</a></li>
            <li><a href="dichvu.html">Dịch vụ / Chuyên khoa</a></li>
            <li><a href="bacsi.html">Đội ngũ bác sĩ</a></li>
            <li><a href="datlich.html">Đặt lịch khám</a></li>
          </ul>
        </div>
        <div>
          <h4>Hỗ trợ</h4>
          <ul>
            <li><a href="gioithieu.html">Về MediCare</a></li>
            <li><a href="lienhe.html">Liên hệ tư vấn</a></li>
            <li><a href="dangnhap.html">Đăng nhập / Đăng ký</a></li>
            <li><a href="user.html">Tra cứu lịch khám</a></li>
          </ul>
        </div>
        <div>
          <h4>Thông tin liên hệ</h4>
          <ul style="font-size:0.9rem;">
            <li>📞 Hotline: 0379 086 095</li>
            <li>✉️ Email: support@medicare.vn</li>
            <li>📍 KCN An Dương, TP. Hải Phòng</li>
            <li>🕒 Hỗ trợ trực tuyến 24/7</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        © 2026 MediCare — Website đặt lịch khám bệnh trực tuyến.
      </div>
    </div>
  `;
}

function initChatWidget() {
  if (document.getElementById("chat-fab")) return;
  const fab = document.createElement("button");
  fab.id = "chat-fab";
  fab.className = "chat-fab";
  fab.type = "button";
  fab.title = "Chat trực tuyến";
  fab.textContent = "💬";

  const panel = document.createElement("div");
  panel.id = "chat-panel";
  panel.className = "chat-panel";
  panel.innerHTML = `
    <div class="chat-header">
      <span>Hỗ trợ trực tuyến MediCare</span>
      <button type="button" id="chat-close" style="background:none;border:none;color:#fff;font-size:1.2rem;">×</button>
    </div>
    <div class="chat-body" id="chat-body">
      <div class="chat-msg chat-bot">Xin chào! Bạn cần hỗ trợ chọn chuyên khoa, tra cứu giờ khám hay đặt lịch?</div>
    </div>
    <form class="chat-form" id="chat-form">
      <input type="text" id="chat-input" class="form-control" placeholder="Nhập câu hỏi..." style="padding:8px 10px;" required />
      <button type="submit" class="btn btn-primary btn-sm">Gửi</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  fab.onclick = () => panel.classList.toggle("open");
  document.getElementById("chat-close").onclick = () => panel.classList.remove("open");

  document.getElementById("chat-form").onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const body = document.getElementById("chat-body");
    const text = input.value.trim();
    if (!text) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg chat-user";
    userMsg.textContent = text;
    body.appendChild(userMsg);
    input.value = "";

    let reply = "Cảm ơn bạn! Bạn có thể đặt lịch tại mục Đặt lịch hoặc gọi hotline 0379 086 095 để được tư vấn nhanh nhất.";
    const low = text.toLowerCase();
    if (low.includes("giờ") || low.includes("mở cửa")) {
      reply = "Phòng khám làm việc từ Thứ 2 đến Thứ 7 (07:30 - 17:30). Hệ thống đặt lịch hoạt động 24/7.";
    } else if (low.includes("đặt lịch") || low.includes("khám")) {
      reply = "Bạn bấm vào nút \"Đặt lịch\" trên thanh menu, chọn chuyên khoa, bác sĩ, ngày giờ rồi nhấn xác nhận nhé!";
    } else if (low.includes("hủy")) {
      reply = "Với lịch đang chờ xác nhận, bạn đăng nhập vào Trang bệnh nhân → Lịch sử đặt khám để hủy lịch.";
    }

    setTimeout(() => {
      const botMsg = document.createElement("div");
      botMsg.className = "chat-msg chat-bot";
      botMsg.textContent = reply;
      body.appendChild(botMsg);
      body.scrollTop = body.scrollHeight;
    }, 350);
  };
}

function initPublicLayout(activePage) {
  renderHeader(activePage);
  renderFooter();
  initChatWidget();
}

function getHeroIllustrationSVG() {
  return `
    <svg viewBox="0 0 460 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa bác sĩ khám bệnh">
      <rect width="460" height="320" rx="18" fill="#F2F7FF"/>
      <circle cx="235" cy="158" r="118" fill="#DCEBFF"/>
      <circle cx="380" cy="86" r="24" fill="#D1F5E0"/>
      <path d="M380 76V96M370 86H390" stroke="#22A559" stroke-width="5" stroke-linecap="round"/>
      <rect x="44" y="70" width="66" height="92" rx="10" fill="#FFFFFF" stroke="#BBD6FF" stroke-width="3"/>
      <rect x="61" y="61" width="32" height="14" rx="5" fill="#1677FF"/>
      <rect x="57" y="92" width="40" height="7" rx="3.5" fill="#22A559"/>
      <rect x="57" y="109" width="32" height="7" rx="3.5" fill="#93C5FD"/>
      <rect x="57" y="126" width="40" height="7" rx="3.5" fill="#93C5FD"/>
      <rect x="57" y="143" width="26" height="7" rx="3.5" fill="#CBD5E1"/>
      <circle cx="112" cy="222" r="26" fill="#FFFFFF" stroke="#1677FF" stroke-width="2.5"/>
      <path d="M100 222L108 230L124 214" stroke="#22A559" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="256" width="164" height="16" rx="8" fill="#1E3A8A"/>
      <rect x="168" y="210" width="126" height="52" rx="14" fill="#FFFFFF"/>
      <circle cx="195" cy="138" r="22" fill="#FDE68A"/>
      <path d="M174 134C174 118 184 112 195 112C208 112 217 120 217 134" fill="#1E293B"/>
      <path d="M162 248V184C162 170 174 162 195 162C216 162 228 170 228 184V248H162Z" fill="#FFFFFF" stroke="#1677FF" stroke-width="3"/>
      <path d="M195 162V210" stroke="#93C5FD" stroke-width="3"/>
      <path d="M180 170C180 190 195 198 206 198" stroke="#1E40AF" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="212" cy="198" r="6" fill="#1677FF"/>
      <path d="M214 185L260 195" stroke="#1677FF" stroke-width="10" stroke-linecap="round"/>
      <circle cx="290" cy="144" r="21" fill="#FCD34D"/>
      <path d="M270 140C270 124 278 118 290 118C302 118 310 124 310 140" fill="#334155"/>
      <path d="M256 248V192C256 177 270 168 290 168C310 168 324 177 324 192V248H256Z" fill="#EF4444"/>
      <rect x="336" y="138" width="84" height="46" rx="10" fill="#FFFFFF" stroke="#F87171" stroke-width="2.5"/>
      <path d="M348 161H362L369 147L378 174L386 156L393 161H408" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="52" y="246" width="54" height="40" rx="8" fill="#FFFFFF" stroke="#1677FF" stroke-width="2.5"/>
      <rect x="69" y="238" width="20" height="8" rx="3" fill="#1677FF"/>
      <path d="M79 258V274M71 266H87" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `;
}