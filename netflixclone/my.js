const questions = document.querySelectorAll(".question");

questions.forEach(question => {
    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;
        const sign = question.querySelector("span");

        answer.classList.toggle("open");

        if(answer.classList.contains("open")){
            sign.textContent = "×";
        }else{
            sign.textContent = "+";
        }
    });
});