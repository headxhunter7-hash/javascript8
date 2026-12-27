// let books=["english","maths","science","urdu","islamiyat","physics","chemistry","biology"];
// let userInput=prompt("1.issue a book\n2.return a book\n3.search books\n4.view all books");
// if(userInput=="1"){
//     let issueBook=prompt("Enter the book name");
//     let index=books.indexOf(issueBook);
//         if(index>=0 ){
//         books.splice(index,1);
//         document.write(issueBook+" has been issued <br><br>");
//         document.write("now available books:<br>")
//         for(let i=0;i<books.length;i++){
//             document.write(books[i]+"<br>");
//         }
//     }else{
//         document.write(issueBook+" is not available");
//     }
// }
// else if(userInput=="2"){
//     let returnbook=prompt("enter bookname you want to return")
//     books.push(returnbook);
//     document.write("book return sucessfully <br>")
//     document.write("now available books is<br>")
//     for(let i=0;i<books.length;i++){
//         document.write(books[i]+"<br>");
//     }
//  document.write("you return "+returnbook+" book")
    
// }
// else if(userInput=="3"){
//     let searchbook=prompt("search book")
//    let search=books.includes(searchbook)
//     if(search==true)
//         document.write(searchbook+" is available")
//     else if(search==false)
//         document.write(searchbook+" is not available in our library")
// }
// else if(userInput=="4"){
//     document.write("all books is our library:<br>")
//     for(let i=0; i<books.length; i++)
//         document.write(books[i]+ "<br>");
// }
// else{
//     document.write("invalid")
// }
//       Lucky Draw Game 
// var randomNumber = 13;
// var attempts = 0;
// var won = false;

// for (var i = 1; i <= 5; i++) {

//     var guess = prompt("Guess the number between 1 and 20:");

//     attempts++;

//     if (guess == randomNumber) {
//         alert("Congratulations! You Won.");
//         won = true;
//         break;
//     }
// }

// if (won == false) {
//     alert("Better Luck Next Time.");
//     alert("Correct Number: " + randomNumber);
// }
// alert("Attempts Used: " + attempts);
//bus management system
let busSeats=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
let bookedSeats=[];
let userInput=prompt("1.booking seats\n2.cancelling booking\n3.show available seats");
if(userInput=="1"){
    let seats=Number(prompt("what seat number you want to book"));
    let index=busSeats.indexOf(seats);
    if(index!==-1){
        busSeats.splice(index,1);
        bookedSeats.push(seats);
        alert("seat booked sucessfully")

    }
else{
    alert("seat already booked")
}
}
else if(userInput=="2"){
    let seats2=Number(prompt("which seat number you have"))
    let index2=bookedSeats.indexOf(seats2);
    if(index2 !== -1){
        bookedSeats.splice(index2,1);
        busSeats.push(seats2)
        alert("booking cancelled successfully")

    }
    else{
        alert("seat is not booked")
    }
}
else if(userInput=="3"){
    alert(busSeats);
    alert(bookedSeats)
}
else{
    alert("invalid")
}
