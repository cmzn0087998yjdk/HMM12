const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

// YES BUTTON
yesBtn.addEventListener("click", () => {
    question.innerHTML = "Yayyy I Love You ";
    gif.src = "https://th.bing.com/th/id/R.12ba26b80e573712b3fb277fe1aa91b1?rik=5Dg0YLwan6UQ9A&pid=ImgRaw&r=0";

    // 💖 stickers
    for (let i = 0; i < 10; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "absolute";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        heart.style.fontSize = "24px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
});

// function for moving No button
function moveNoBtn() {
    const noBtnRect = noBtn.getBoundingClientRect();

    const maxX = window.innerWidth - noBtnRect.width;
    const maxY = window.innerHeight - noBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// PC (mouse)
noBtn.addEventListener("mouseover", moveNoBtn);

// 📱 Phone (touch)
noBtn.addEventListener("touchstart", moveNoBtn);