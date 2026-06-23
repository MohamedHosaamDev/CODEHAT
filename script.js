function check() {
    let score = 0;

    const answers = {
        q1: "YES",
        q2: "cout",
        q3: "543",
        q4: "if (expression)",
        q5:"n/"
    };

    for (let key in answers) {
        let selected = document.querySelector(`input[name="${key}"]:checked`);
        if (selected && selected.value === answers[key]) {
            score++;
        }
    }

    document.getElementById("result").textContent =
        "Your Score is: " + score + "/5";
}
