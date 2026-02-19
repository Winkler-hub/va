    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const funnyImg = document.getElementById("funnyImg");
    const loveImg = document.getElementById("loveImg");

    let moveCount = 0;

    function moveButton() {
        const x = Math.random() * 500;
        const y = Math.random() * 400;

        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        moveCount++;

        if (moveCount === 3) {
            showFunnyImage();
        }
    }

    function showFunnyImage() {
        funnyImg.style.display = "block";

        setTimeout(() => {
            funnyImg.style.display = "none";
            moveCount = 0;
        }, 5000);
    }

    noBtn.addEventListener("mouseover", moveButton);

    yesBtn.addEventListener("click", () => {
        document.querySelector("h1").innerHTML = "🥰 T'es très gentille ! 🥰";
        loveImg.style.display = "block";
        noBtn.style.display = "none";
        yesBtn.style.display = "none";
    });