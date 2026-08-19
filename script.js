function startTest() {
    document.querySelector(".page-one").style.display = "none";
    document.querySelector(".question-one").style.display = "block";
}
function nextQuestion() {
    document.querySelector(".question-one").style.display = "none";
    document.querySelector(".question-two").style.display = "block";
}
function goToQuestionThree() {
    document.querySelector(".question-two").style.display = "none";
    document.querySelector(".question-three").style.display = "block";
}
function finishTest() {

    document.querySelector(".question-three").style.display = "none";

    document.querySelector(".final-page").style.display = "block";

}