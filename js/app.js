document.addEventListener("DOMContentLoaded", function () {

  // ===== LẤY PHẦN TỬ =====
  let form = document.getElementById("registerForm");
  let formContainer = document.getElementById("formContainer");
  let resultContainer = document.getElementById("resultContainer");
  let resultContent = document.getElementById("resultContent");

  // ===== SỰ KIỆN SUBMIT =====
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // ===== BIẾN KIỂM TRA =====
    let isValid = true;

    // ===== LẤY DỮ LIỆU =====
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let gender = document.querySelector("input[name='gender']:checked");
    let bio = document.getElementById("bio").value.trim();
    let hobbies = document.querySelectorAll(".checkbox-group input:checked");

    // ===== XÓA LỖI CŨ =====
    clearErrors();

    // ===== KIỂM TRA HỌ TÊN =====
    if (fullname === "") {
      showError("fullnameError", "Vui lòng nhập họ và tên.");
      isValid = false;
    } else if (fullname.length > 50) {
      showError("fullnameError", "Tối đa 50 ký tự.");
      isValid = false;
    }

    // ===== KIỂM TRA EMAIL =====
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      showError("emailError", "Vui lòng nhập email.");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      showError("emailError", "Email không đúng định dạng.");
      isValid = false;
    }

    // ===== KIỂM TRA PHONE =====
    if (phone === "") {
      showError("phoneError", "Vui lòng nhập số điện thoại.");
      isValid = false;
    }

    // ===== KIỂM TRA GIỚI TÍNH =====
    if (!gender) {
      showError("genderError", "Vui lòng chọn giới tính.");
      isValid = false;
    }

    // ===== NẾU HỢP LỆ =====
    if (isValid) {
      alert("Đăng ký thành công!");

      // Lấy danh sách sở thích
      let hobbyList = [];
      hobbies.forEach(function (hobby) {
        hobbyList.push(hobby.value);
      });

      // Ẩn form – Hiện kết quả
      formContainer.style.display = "none";
      resultContainer.style.display = "block";

      // Hiển thị thông tin
      resultContent.innerHTML = `
        <p><strong>Họ và tên:</strong> ${fullname}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Giới tính:</strong> ${gender.value}</p>
        <p><strong>Sở thích:</strong> ${hobbyList.join(", ") || "Không có"}</p>
        <p><strong>Giới thiệu:</strong> ${bio || "Không có"}</p>
      `;
    }
  });

  // Xóa toàn bộ lỗi
  let clearErrors = () =>
    document.querySelectorAll(".error")
      .forEach(e => e.textContent = "");

  // Hiển thị lỗi
  let showError = (id, msg) =>
    document.getElementById(id).textContent = msg;
});
