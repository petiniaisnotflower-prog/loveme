const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

// NO button moves
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// YES button click
yesBtn.addEventListener("click", () => {

    // Card доторх контентыг солих
    document.querySelector(".card").innerHTML = `
        <p>Би ч бас чамд маш их хайртай шүү 😘</p>
    `;
});
