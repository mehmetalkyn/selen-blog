const form = document.getElementById("mesajForm");

const bildirim = document.getElementById("bildirim");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const ad = document.getElementById("ad").value;

    const email = document.getElementById("email").value;

    const mesaj = document.getElementById("mesaj").value;

    if (ad === "" || email === "" || mesaj === "") {

        bildirim.innerHTML = "⚠️ Lütfen tüm alanları doldurun.";

        bildirim.style.background = "#ffd6d6";

        bildirim.style.color = "#a40000";

    }

    else {

        bildirim.innerHTML = "✅ Mesajınız başarıyla iletildi.";

        bildirim.style.background = "#dfffe0";

        bildirim.style.color = "#007a1c";

        form.reset();

    }

});