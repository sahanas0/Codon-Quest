/*This file allows the user to navigate to the Learn Protein Synthesis page from 
the title page. 

Mr. DeRuiter, our course instructor gave us this code in class. We modified it by 
recording the user's name and storing it in localStorage so it can be accessed by 
the codonQuest.html page and display a greeting to the user.  
*/
function goToNextPage(nextPage) {
  let nameInput = document.querySelector("#enterNameBox");
  localStorage.setItem("name", nameInput.value);
  window.location.href = nextPage;
}
