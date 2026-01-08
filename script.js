// HEADER IMAGE POPUP
if (
  document.getElementById("header-img") &&
  document.getElementById("header-image-popup")
) {
  const header_image = document.getElementById("header-img");
  const header_image_popup_container = document.getElementById("header-image-popup");
  header_image.addEventListener("click", function () {
    if (
      header_image_popup_container.style.display === "none" ||
      header_image_popup_container.style.display === ""
    ) {
      header_image_popup_container.style.display = "block";
      const rect = header_image.getBoundingClientRect();
      header_image_popup_container.style.top = rect.bottom + "px";
      header_image_popup_container.style.left = rect.left + "px";
    } else {
      header_image_popup_container.style.display = "none";
    }
  });
}

// HEADER PLACEHOLDER
if (
  document.querySelector("#header-placeholder-change") &&
  document.querySelector("#header-placeholder-change input")
) {
  const header_container = document.querySelector("#header-placeholder-change");
  const header_searchBox = document.querySelector("#header-placeholder-change input");
  header_container.addEventListener("click", function () {
    setTimeout(function () {
      header_searchBox.placeholder = "Destination Lists";
    }, 1000);
  });
}

// HEART ICON CHANGE
if (document.querySelectorAll(".heart_icon_change").length > 0) {
  document.querySelectorAll(".heart_icon_change").forEach(function (icon) {
    icon.addEventListener("click", function () {
      if (icon.classList.contains("ri-poker-hearts-line")) {
        icon.classList.remove("ri-poker-hearts-line");
        icon.classList.add("ri-poker-hearts-fill", "heart_icon_active");
      } else {
        icon.classList.remove("ri-poker-hearts-fill", "heart_icon_active");
        icon.classList.add("ri-poker-hearts-line");
      }
    });
  });
}

// AUTO SLIDER FOR DESCRIPTION SECTION 2
if (document.getElementById("description-section-2-slider")) {
  const slider = document.getElementById("description-section-2-slider");
  slider.innerHTML += slider.innerHTML;
  let scrollSpeed = 5;
  slider.scrollLeft = slider.scrollWidth / 2;
  function autoSlide() {
    slider.scrollLeft -= scrollSpeed;
    if (slider.scrollLeft <= 0) {
      slider.scrollLeft = slider.scrollWidth / 2;
    }
    requestAnimationFrame(autoSlide);
  }
  autoSlide();
}

// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// =================== CATEGORIES ================
if (
  document.getElementById("Open-categories-container-2") &&
  document.getElementById("categories-container-1") &&
  document.getElementById("categories-container-2")
) {
  const openBtn = document.getElementById("Open-categories-container-2");
  const container_1 = document.getElementById("categories-container-1");
  const container_2 = document.getElementById("categories-container-2");
  openBtn.addEventListener("click", function () {
    container_1.style.display = "none";
    container_2.style.display = "grid";
  });
}

// LOGIN AND SIGNUP
if (
  document.querySelector('.login_container') &&
  document.querySelector('.signup_container') &&
  document.querySelector('.open_login_container') &&
  document.querySelector('.close_login_container') &&
  document.querySelector('.open_signup_container') &&
  document.querySelector('.close_signup_container') &&
  document.querySelector('.login_successfull') &&
  document.querySelector('.signup_successfull')
) {
  const loginContainer = document.querySelector('.login_container');
  const signupContainer = document.querySelector('.signup_container');
  const openLoginBtns = document.querySelectorAll('.open_login_container');
  const closeLogin = document.querySelector('.close_login_container');
  const loginSuccess = document.querySelector('.login_successfull');
  const openSignup = document.querySelector('.open_signup_container');
  const closeSignup = document.querySelector('.close_signup_container');
  const signupSuccess = document.querySelector('.signup_successfull');
  openLoginBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      loginContainer.style.display = 'flex';
      signupContainer.style.display = 'none';
    });
  });
  closeLogin.addEventListener('click', function () {
    loginContainer.style.display = 'none';
  });
  loginSuccess.addEventListener('click', function () {
    const loginLeft = document.querySelector('.login_left_container');
    if (loginLeft) {
      loginLeft.innerHTML = `
        <div style="background-color: var(--primary-color);display: flex;
        justify-content: center;align-items: center;height: 100%;border-radius: 10px;color: white;">
          <h2>Login Successfully!</h2>
        </div>
      `;
    }
    setTimeout(function () {
      window.location.href = "home.html";
    }, 2000);
  });
  openSignup.addEventListener('click', function () {
    signupContainer.style.display = 'flex';
    loginContainer.style.display = 'none';
  });
  closeSignup.addEventListener('click', function () {
    signupContainer.style.display = 'none';
  });
  signupSuccess.addEventListener('click', function () {
    const signupRight = document.querySelector('.signup_right_container');
    if (signupRight) {
      signupRight.innerHTML = `
        <div style="background-color: var(--primary-color);display: flex;
        justify-content: center;align-items: center;height: 100%;border-radius: 10px;color: white;">
          <h2>Sign Up Successfully!</h2>
        </div>
      `;
    }
    setTimeout(function () {
      window.location.href = "home.html";
    }, 2000);
  });
}