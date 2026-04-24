/*This file contains the information for the buttons that the user presses on the 
Learn Protein Synthesis page. There are three bullet points displayed for each 
element circled in red in the protein synthesis pathway image. */

/*Display greeting to the user on the top right of the nav bar*/
const userName = localStorage.getItem("name");
if (userName) {
  document.getElementById("greeting").textContent = "Hi " + userName + "!";
}

/*Creating array of all the elements in the protein synthesis pathway*/
let elementNamesArr = [
  "DNA",
  "Codon",
  "Base-pair",
  "Nucleus",
  "Pre-mRNA",
  "mRNA",
  "Ribosome",
  "Polypetide Chain",
  "tRNA",
  "Amino Acid",
];

/*Creating the first bullet point of each element*/
let bulletOneArr = [
  "DNA (deoxyribonucleic acid) carries the genetic instructions used in the development & functioning of all living organisms.",
  "A sequence of three mRNA nucleotides that correspond to a specific amino acid.",
  "Bonded nucleotide pairs that form the DNA helix (A-T, C-G)",
  "Organelle in eukaryotic cells that contain the DNA",
  "Initial RNA transcript produced directly from DNA during transcription in eukaryotes",
  "Messenger RNA carries genetic information from DNA to the ribosome",
  "Assembles amino acids into proteins using mRNA instructions",
  "A sequence of amino acids linked by peptide bonds",
  "Carries specific amino acids to the ribosome during translation",
  "Building blocks of proteins",
];

/*Creating the second bullet point of each element*/
let bulletTwoArr = [
  "It is made of two antiparallel strands, forming a double helix. It is build from nucleotides (A, T, C, G)",
  "There are 64 codons in total, including start and stop signals for translation.",
  "They are held together by hydrogen bonds, giving DNA both stability and flexibility",
  "Site of transcription, where DNA is used to create pre-mRNA",
  "Contains introns (non-coding regions) and exons (coding regions)",
  "Produced after pre-mRNA is processed and transported out of the nucleus",
  "Contain two main subunits made of rRNA (ribosomal RNA) and proteins",
  "Folds into specific three-dimensional shape to become a functional protein",
  "Has an anticodon that pairs with a complementary mRNA codon",
  "There are 20 standard amino acids, each with a unique side chain",
];

/*Creating the third bullet point of each element*/
let bulletThreeArr = [
  "Segments of DNA are called genes.",
  "Codons are read by the ribosome during protein synthesis.",
  "Base pairing ensures accurate DNA replication and transcription",
  "Nuclear membrane controls what enters/exits, protecting its genetic material",
  "Before leaving the nucleus, it undergoes splicing, where a 5' cap and poly-A tail are added",
  "Ribosomes then read mRNA codons to build polypeptides during translation",
  "tRNAs (transfer RNA) bring amino acids to the ribosome, matching codons via anticodons",
  "The sequence of codons in mRNA determines the order of amino acids in the chain",
  "Ensures the correct amino acid is added to the growing polypeptide chain",
  "During translation, they link together via peptide bonds to form polypeptides",
];

/*When the user selects an element on the protein synthesis pathway image, this function 
is called to put the information in the box on the right of the screen. */
function showElementInfo(num) {
  let elementName = elementNamesArr[num];
  let bulletOne = bulletOneArr[num];
  let bulletTwo = bulletTwoArr[num];
  let bulletThree = bulletThreeArr[num];
  document.getElementById("element-info-box").innerHTML =
    elementName +
    "<br>" +
    "<br>" +
    bulletOne +
    "<br>" +
    "<br>" +
    bulletTwo +
    "<br>" +
    "<br>" +
    bulletThree;
}
