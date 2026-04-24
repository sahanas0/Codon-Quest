/*
This file contains the logic for our two quizzes (transcription & translation and build amino acids). 
We used an three arrays: one for questions, one for options, and one for answers. We randomly select
4 questions from a bank of 20 per quiz and display it to the user. Their score is kept and displayed 
at the end in results.html. 

We got inspiration for this quiz game from CodePicker on Medium:  
https://medium.com/@codepicker57/building-an-interactive-quiz-with-html-css-and-javascript-efe9bd8129e2        

In the original code, they created an array of objects with question, options, and answer properties. We
decided to split it into three seperate arrays because it was easier to understand, organize, and add new questions. 
*/

/* The logic for both quizzes are the same, so when the user presses on the quiz they want to play, the word 
"knowledge" or "amino" is passed through the onClick function in quizHome.js. using local storage, we access 
the word and add the corresponding question type to the questions, options, and answers arrays. */
const quizType = localStorage.getItem("quizType");
let questions = new Array();
let options = new Array();
let answers = new Array();

/* Creating all Transcription and Translation quiz questions, options, answers */

if (quizType == "knowledge") {
  questions[0] = "Where doees mRNA carry DNA?";
  questions[1] = "Which kinds of RNA are in the ribosome?";
  questions[2] = "How many codons are there in total?";
  questions[3] = "What is an amino acid?";
  questions[4] = "What is a base pair?";
  questions[5] = "What is the purpose of the nucleus?";
  questions[6] = "What does translation produce?";
  questions[7] = "What does transcription produce?";
  questions[8] = "What is the purpose of tRNA?";
  questions[9] = "What is the purpose of the polypeptide chain?";
  questions[10] = "What is the purpose of DNA?";
  questions[11] = "Where does transcription occur?";
  questions[12] = "What is produced immediately after transcription?";
  questions[13] = "What happens to pre-mRNA before it leaves the nuclues?";
  questions[14] = "What structure reads codons during translation?";
  questions[15] = "What matches with a codon on mRNA?";
  questions[16] = "What type of bond links amino acids together?";
  questions[17] = "What determines the order of amino acids in a protein?";
  questions[18] = "In the image, what is the orange structure in translation?";
  questions[19] = "The chain of green circles represents what?";
  questions[20] = "Why are there 64 codons but only 20 amino acids?";

  //Created all the options that the user could select

  options[0] = ["Cytoplasm", "Golgi Apparatus", "Ribosome", "Nucleus"];
  options[1] = ["tRNA & mRNA", "mRNA & rRNA", "nRNA & tRNA", "rRNA & tRNA"];
  options[2] = ["64", "8", "16", "32"];
  options[3] = [
    "They help to form the ribsome for protein-making",
    "They smush together to form a ribsome",
    "They are the building blocks of proteins",
    "They are essential for transcription",
  ];
  options[4] = [
    "They are enzymes produced by the ribosome",
    "They compel a person to go BASE jumping",
    "They are made up of circular amino acids",
    "They are bonded nucleotides that form DNA (A-T, C-G)",
  ];
  options[5] = [
    "It is located outside of the cell to regulate the cell membrane",
    "It is where DNA is used to produce pre-mRNA",
    "mRNA flows readily from it",
    "proteins are produced in it",
  ];
  options[6] = [
    "It produces DNA",
    "It produces RNA",
    "It produces a polypeptide chain",
    "It produces a ribosome",
  ];
  options[7] = [
    "It produces an messenger RNA",
    "It produces a transfer RNA",
    "It produces an amino acid",
    "It produces a polypeptide chain",
  ];
  options[8] = [
    "It aids in the transcription of DNA to RNA",
    "It brings amino acids to the ribosome based off of anticodons",
    "It has the same purpose as mRNA",
    "It has some rRNA in it",
  ];
  options[9] = [
    "It is a cluster of amino acids without any specific bonding",
    "It is produced by the nucleus to make a chain of amino acids",
    "It becomes a ribosome for the cell to use",
    "It folds into a 3D shape to become a functional protein",
  ];
  options[10] = [
    "It can directly be used in the ribosome to make amino acids",
    "It carries genetic instructions used in the development of organisms",
    "It aids tRNA with carrying amino acids",
    "It stands for deoxyribose nucleic acid",
  ];
  options[11] = ["Cytoplasm", "Ribsome", "Nucleus", "Cell Membrane"];
  options[12] = ["pre-mRNA", "mRNA", "tRNA", "protein"];
  options[13] = [
    "It is translated",
    "It is spliced",
    "It becomes DNA",
    "It binds to tRNA",
  ];
  options[14] = ["DNA", "tRNA", "Nucleus", "Ribsome"];
  options[15] = [
    "Another codon",
    "A base pair",
    "An anticodon on tRNA",
    "A protein",
  ];
  options[16] = [
    "Peptide bond",
    "Ionic bond",
    "Hydrogen bond",
    "Covalent base bond",
  ];
  options[17] = [
    "DNA shape",
    "Ribosome size",
    "Number of tRNAs",
    "Sequence of codons in mRNA",
  ];
  options[18] = ["Nucleus", "Ribsome", "DNA", "Golgi apparatus"];
  options[19] = ["DNA Strand", "mRNA", "Polypeptide chain", "tRNA"];
  options[20] = [
    "Codons repeat randomly",
    "Multiple codons code for the same amino acid",
    "Some codons are unused",
    "Amino acids combine",
  ];

  /*Here, the original code stored the answers as strings, but we decided to store the answers based
  on the index numbers because it was more efficient for checking if the user clicked the right button. */

  answers[0] = 2;
  answers[1] = 3;
  answers[2] = 0;
  answers[3] = 2;
  answers[4] = 3;
  answers[5] = 1;
  answers[6] = 2;
  answers[7] = 0;
  answers[8] = 1;
  answers[9] = 3;
  answers[10] = 1;
  answers[11] = 2;

  answers[12] = 0;
  answers[13] = 1;
  answers[14] = 3;
  answers[15] = 2;
  answers[16] = 0;
  answers[17] = 3;
  answers[18] = 1;
  answers[19] = 2;
  answers[20] = 1;
} else {

/* Creating all Codon Mapping quiz questions, options, answers */
  questions[0] = "What amino acid does the codon UAG correspond to?";
  questions[1] = "What amino acid does the codon CUU correspond to?";
  questions[2] = "What amino acid does the codon AGC correspond to?";
  questions[3] = "What amino acid does the codon CAC correspond to?";
  questions[4] = "What amino acid does the codon GAG correspond to?";
  questions[5] = "What amino acid does the codon GAU correspond to?";
  questions[6] = "What amino acid does the codon UUC correspond to?";
  questions[7] = "What amino acid does the codon AUG correspond to?";
  questions[8] = "What amino acid does the codon AAA correspond to?";
  questions[9] = "What amino acid does the codon CGG correspond to?";
  questions[10] = "What amino acid does the codon UAC correspond to?";
  questions[11] = "What amino acid does the codon GGG correspond to?";
  questions[12] = "What amino acid does the codon UGA correspond to?";
  questions[13] = "What amino acid does the codon UCU correspond to?";
  questions[14] = "What amino acid does the codon CGC correspond to?";
  questions[15] = "What amino acid does the codon CAU correspond to?";
  questions[16] = "What amino acid does the codon CCG correspond to?";
  questions[17] = "What amino acid does the codon AAU correspond to?";
  questions[18] = "What amino acid does the codon GGU correspond to?";
  questions[19] = "What amino acid does the codon GCC correspond to?";
  questions[20] = "What amino acid does the codon GCA correspond to?";

  options[0] = ["Stop", "Lysine", "Glutamic Acid", "Leucine"];
  options[1] = ["Cysteine", "Glutamine", "Threonine", "Leucine"];
  options[2] = ["Methionine", "Valine", "Serine", "Tryptophan"];
  options[3] = ["Arginine", "Histidine", "Proline", "Cysteine"];
  options[4] = ["Tyrosine", "Leucine", "Alanine", "Glutamic acid"];
  options[5] = ["Aspartic Acid", "Glutamic Acid", "Histidine", "Serine"];
  options[6] = ["Isoleucine", "Proline", "Phenylalanine", "Leucine"];
  options[7] = ["Aspartic Acid", "Methionine", "Proline", "Stop"];
  options[8] = ["Isoleucine", "Cysteine", "Lysine", "Asparagine"];
  options[9] = ["Serine", "Alanine", "Glycine", "Arginine"];
  options[10] = ["Tryptophan", "Tyrosine", "Valine", "Arginine"];
  options[11] = ["Aspartic acid", "Isoleuin", "Glycine", "Proline"];
  options[12] = ["Lysine", "Serine", "Stop", "Methionine"];
  options[13] = ["Serine", "Histidine", "Arginine", "Asparagine"];
  options[14] = ["Arginine", "Phenylalanine", "Cysteine", "Tryptophan"];
  options[15] = ["Tyrosine", "Histidine", "Glycine", "Glutamic acid"];
  options[16] = ["Methionine", "Stop", "Serine", "Proline"];
  options[17] = ["Asparagine", "Stop", "Leucine", "Valine"];
  options[18] = ["Valine", "Alanine", "Glycine", "Threonine"];
  options[19] = ["Threonine", "Phenylalanine", "Isoleucine", "Alanine"];
  options[20] = ["Glutamine", "Alanine", "Proline", "Asparagine"];

  answers[0] = 0;
  answers[1] = 3;
  answers[2] = 2;
  answers[3] = 1;
  answers[4] = 3;
  answers[5] = 0;
  answers[6] = 2;
  answers[7] = 1;
  answers[8] = 2;
  answers[9] = 3;
  answers[10] = 1;
  answers[11] = 2;
  answers[12] = 2;
  answers[13] = 0;
  answers[14] = 0;
  answers[15] = 1;
  answers[16] = 3;
  answers[17] = 0;
  answers[18] = 2;
  answers[19] = 3;
  answers[20] = 1;
}

/*Selecting 4 random indices. if the randomly generated number from the math.random function
is already in the chosen indexes array, then it is not included and the loop continues until 
there are 4 elements inside chosenIndexes.      

Also, the original code showed ALL the questions from their bank, but we decided to use Math.random() to 
randomly generate a few questions so that the game is different each time the user plays it. */
let chosenIndexes = [];

while (chosenIndexes.length < 4) {
  let r = Math.floor(Math.random() * questions.length);

  if (!chosenIndexes.includes(r)) {
    chosenIndexes.push(r);
  }
}

var qElement = document.getElementById("question");
var optionsElement = document.getElementById("options");

var currentQuestion = 0;
var score = 0;

//We added this variable (different from original internet source code) to show the number question that the user is on.
var showQuestionNumber = 1;

function showQuestion() {
  //Real index gets the index of the randomly selected question in the OVERALL "questions" array
  var realIndex = chosenIndexes[currentQuestion];

  qElement.innerText = showQuestionNumber + ". " + questions[realIndex];

  //clear what was previously in the options element
  optionsElement.innerHTML = "";

  //this loop makes a new button for each answer choice
  //each element in options has 4 "sub elements" like for example options[0] = [10,2,33,15]
  for (let i = 0; i < options[realIndex].length; i++) {
    let btn = document.createElement("button");
    btn.className = "button-style";
    //put the answer choice on the button
    btn.innerText = options[realIndex][i];

    /*when the user clicks on the button, the function selectAnswer is called
        the parameter i means the the button number (Out of the sub 4 elements) the user clicked
        the parameter realIndex is the question that we are on
        the parameter btn gives the specific button we are on (so the color can be changed based on correct/wrong)
    */
    btn.addEventListener("click", function () {
      selectAnswer(i, realIndex, btn);
    });

    //this adds the button to the webpage so you can see it
    optionsElement.appendChild(btn);
  }
}

/*this function accepts three parameters: chosenOption, realIndex, and button
    chosenOption is used to check if the answer the user selected is correct
    real index is the index of the question the user is on 
    button is passed so the background color can be changed 
*/
function selectAnswer(chosenOption, realIndex, button) {
  /*if the option the user chose is the same answer as in the easyAnswers array, the 
    score increases and the background of the button changes to green. if it is not
    the same, the background of the color changes to red. 
    In the original code, they did not change the background. we added this ourselves*/
  if (chosenOption === answers[realIndex]) {
    score++;
    button.style.background = "lightgreen";
  } else {
    button.style.background = "red";
  }

  //put all buttons in a variable
  var allBtns = optionsElement.querySelectorAll("button");
  //disable all the buttons so they cannot be pressed anymore after they select the answer
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].disabled = true;
  }

  moveToNextQuestion();
}

/*this function waits .7 seconds before moving on to the next question.
    first, it increments the current question number, and then it checks if 
    there are still questions left in the chosenIndexes array. if there is, 
    it calls the function show question, but if not, then it calls the function showresult. */
function moveToNextQuestion() {
  setTimeout(function () {
    currentQuestion++;
    showQuestionNumber++;

    if (currentQuestion < chosenIndexes.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 700);
}

/*In the original code, they showed the results on the same page using innerHTML, but we decided to 
save it to localStorage and navigate to a separate page, "results.html" because it was easier to organize
and centralize the gifs, and it also reduced the amount of redundant code becuase it would have been the
same for the easy and hard quizzes. */
function showResult() {
  localStorage.setItem("finalScore", score);
  localStorage.setItem("questionTotal", chosenIndexes.length);
  window.location.href = "results.html";
}

//This starts the quiz by showing the first question
showQuestion();
