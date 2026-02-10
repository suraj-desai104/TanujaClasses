// Tanuja Classes – Form Submission Logic (वेगळा JS फाइल)
// उद्देश:
// 1. प्री-नोंदणी फॉर्ममधील माहिती वाचणे
// 2. SheetDB API मार्फत डेटा Google Sheet / Excel मध्ये POST करणे
// 3. यशस्वी नोंदणी नंतर पालकांना मराठीत संदेश दाखवणे

(function () {
  const form = document.getElementById("preRegForm");
  const messageEl = document.getElementById("formMessage");
  const popup = document.getElementById("successPopup");
  const popupCloseBtn = document.getElementById("popupCloseBtn");

  function setMessage(text, type) {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.classList.remove("success", "error");
    if (type) {
      messageEl.classList.add(type);
    }
  }

  if (form) {
    // फॉर्म कार्ड स्क्रोलमध्ये आल्यावर animated दिसण्यासाठी
    const formCard = form.closest(".form-card");
    if (formCard && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              formCard.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      observer.observe(formCard);
    } else if (formCard) {
      // जुन्या ब्राउझरसाठी – animation शिवाय थेट दिसू द्या
      formCard.classList.add("is-visible");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const studentName = document.getElementById("studentName").value.trim();
      const standard = document.getElementById("standard").value.trim();
      const parentName = document.getElementById("parentName").value.trim();
      const schoolName = document.getElementById("schoolName").value.trim();
      const mobile = document.getElementById("mobile").value.trim();

      if (!studentName || !standard || !parentName || !schoolName || !mobile) {
        setMessage("कृपया सर्व माहिती पूर्ण भरा.", "error");
        return;
      }

      if (!/^\d{10}$/.test(mobile)) {
        setMessage("मोबाईल नंबर 10 अंकांचा असावा.", "error");
        return;
      }

      setMessage("कृपया थांबा, नोंदणी पाठवली जात आहे...", null);

      const actionUrl = form.getAttribute("action");
      const formData = new FormData(form);

      fetch(actionUrl, {
        method: "POST",
        body: formData,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          form.reset();
          setMessage(
            "नोंदणी यशस्वी झाली आहे. Class App ची माहिती लवकरच पाठवली जाईल.",
            "success"
          );
          // यशस्वी नोंदणी झाल्यावर popup दाखवा
          if (popup) {
            popup.classList.add("is-visible");
          }
        })
        .catch(() => {
          setMessage(
            "नोंदणी पाठवताना अडचण आली. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
            "error"
          );
        });
    });
  }

  // Popup बंद करण्यासाठी events
  if (popup && popupCloseBtn) {
    popupCloseBtn.addEventListener("click", () => {
      popup.classList.remove("is-visible");
    });

    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.classList.remove("is-visible");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        popup.classList.remove("is-visible");
      }
    });
  }

  // फूटरमधील वर्ष आपोआप सेट करणे
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();

