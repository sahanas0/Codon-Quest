/*This file allows the user to navigate through the quiz home and go to either 
the transcription/translation or build amino acids page. 

Mr. DeRuiter, our course instructor gave us this code in class. We modified it by 
passing in another parameter, quizType, to indicate to the program which quiz to 
display. 
*/
function goToNextPage(nextPage, quizType) {
  localStorage.setItem("quizType", quizType);
  window.location.href = nextPage;
}
