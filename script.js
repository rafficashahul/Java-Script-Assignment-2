// 1.Funksjonen skal ta inn et tall som parameter og returnere
// "Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.

function checkNumber(number) {
  if (number % 2 === 0) //step:1 check if the number is divisible by 0
  {
    return "Even"; //step2: if yes, return "Even"
  } else {
    return "Odd"; //step 3: if no,return "Odd"
  }
}
console.log(checkNumber(8)); //prints Even
console.log(checkNumber(11)); //prints Odd

//2.Funksjonen skal ta inn en string som parameter og returnere stringen
//i STORE BOKSTAVER med et utropstegn på slutten.

function loudMessage(string) {
  return string.toUpperCase() + "!"; // Convert the input string to uppercase and add an exclamation mark
}
console.log(loudMessage("this is cool")); 

//3.Funksjonen skal ta inn 2 parametere:
//  - Et navn (string)
//  - En time på døgnet (nummer)
// Funksjonen skal returnere:
// "Ugyldig tid" hvis timeverdien er mindre enn 0.
// "God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
// "God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
// "God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
// "God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
// "Ugyldig tid" hvis timeverdien er større enn 23

function greet(name, hour) {
  if (hour < 0 || hour > 23) {
    return "invalid time";
  } else if (hour >= 0 && hour <= 5) {
    return `GoodNight, ${name}`;
  } else if (hour >= 6 && hour <= 11) {
    return `GoodMorning, ${name}`;
  } else if (hour >= 12 && hour <= 17) {
    return `GoodNoon, ${name}`;
  } else if (hour >= 18 && hour <= 23) {
    return `GoodEvening, ${name}`;
  } else {
    return `Error` && console.error("Error, invalid input");
  }
}
console.log(greet("John",10));

//4. Funksjonen skal ta inn en array som parameter og returnere arrayen
// med første og siste indeks fjernet.
// Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

    // const colorName=["Red","Green","Blue","Yellow"];
    // const sliced=colorName.slice(1,3);
    // console.log(sliced);

function colorName(colors)
{
const sliced=colors.slice(1,3);
console.log(sliced);
}
colorName(["Red","Green","Blue","Yellow"]);

// Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
// ["To", "Tre", "Fire", "Fem"].
const numArray=["one","two","three","four","five","six"];
const numSliced=numArray.slice(1,5);
console.log(numSliced);

//5. Funksjonen skal ta inn en string som parameter.

// Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".

// const updateString="  Javascript is difficult  ";
// const result1=updateString.replace("difficult","fun").trim();
// console.log(result1);

// Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
// Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
// Eksempel 3: "   vanskelig        " skal returnere "gøy".

function updateString(str)
{
  return str.replace("difficult", "fun").trim();
}
const result1=updateString("  JavaScript is difficult  ");
console.log(result1);

const result2=updateString("It is difficult to use methods");
console.log(result2);

const result3=updateString("   difficult   ");
console.log(result3);

// 6.Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
// fullføres ved å bruke passende array-metoder.

// const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

// /*******************************************************************************
// Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.
// Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.
// Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.
// Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.
// Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

const items=["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];
items.shift();
console.log(items);

const index=items.indexOf("Viskelær")
items[index]="Linjal"
console.log(items)

items.splice(0,2,"Markeringspenn");
console.log(items);

const result=items.join("|");
console.log(result);

//Single fuction declaration

function manupulateItems(items1)
{
items1.shift();// Step 1 - Remove first element "Bok"
const index=items1.indexOf("Viskelær")// Step 2 - Replace "Viskelær" with "Linjal"
items1[index]="Linjal";
items1.splice(0,2,"Markeringspenn");// Step 3 - Remove "Penn" and "Notatbok", add "Markeringspenn"
const result=items1.join("|");// Step 4 - Combine all elements with " | "
console.log(result);
}
manupulateItems(["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"]);
