let responses = {
    favoriteMemory: "",
    betterAt: "",
    reliveDay: "",
    perfectDay: "",
    memorableDay: ""
};

function nextScreen(screenNumber) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document
        .getElementById("screen" + screenNumber)
        .classList.add("active");
}

function saveQ1(answer) {

    responses.favoriteMemory = answer;

    alert("I still smile when I think about it ❤️");

    nextScreen(3);
}

function saveQ2(answer) {

    responses.betterAt = answer;

    alert("I will never fall in love unless it is you ❤️");

    nextScreen(4);
}

function saveQ3() {

    responses.reliveDay =
        document.getElementById("memoryBox").value;

    nextScreen(5);
}

function saveQ4(answer) {

    responses.perfectDay = answer;

    alert("Good choice ❤️");

    nextScreen(7);
}

async function saveQ5(answer) {

    responses.memorableDay = answer;

    try {

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({

                    access_key: "0ec9f6bd-5a53-4c0a-ac1c-abc06fa8bd6b",

                    subject: "Lady Love Anniversary Quiz ❤️",

                    favorite_memory: responses.favoriteMemory,

                    better_at: responses.betterAt,

                    relive_day: responses.reliveDay,

                    perfect_day: responses.perfectDay,

                    memorable_day: responses.memorableDay

                })
            }
        );

        const result = await response.json();

        console.log(result);

    } catch (error) {

        console.log(error);

    }

    nextScreen(8);
}
