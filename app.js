// DOM k zariye website dynamic ho jati hai javascript 
// variable mn data store hota hai bytes ki soorat mn aur bytes hote hain binary number ki soorat mn
// premitive mn single data store hota hai
// non premitive mn aik se zyda data store ho skta hai
// there are three types of scope in variables "var, let, const"
// var class/globally use hota hai
// let function scope hota hai lekin fix nhi hota
// const function scope hota hai lekin fix hota
// class multiple cheezon k liye hoti hai isko blueprint bhi kaha jata hai 
// method wo hota hai jo with in class bnaya jye aur class k kaam btaye
// function wo hota hai jo class k bahar bnaya jata hai
// property wo jo class ki khasusiyat bataye baqi yeh method jesa hi hota hai
// function wo hota hai jis k naam k agay circle bracket ajayen
// method mn class define hone k baad . ata hai method ko call krne k liye class bhi zarurat hai
//  compiler woh jo pura code read kre aur end mn error de
// interpreter woh jo waheen stop ho jye jahan error a jaye javascript interpreter hai
// assembler language woh hoti hai jo hardware k sath interact kre
// translator woh jo  for example : "hamari languages ko binary mn change kr k computer ko btata hai"
// alert phele low level language mn hoga phir output bne ga aur phir high level language mn change hoga aur phir show hoga





// prompt k zariye user se information le skte hain


//  prompt mn second value by default show hoti hai
// prompt hamesha string type mn hota hai aur prompt se phele + ajye ga to type number ho jye gi
//  by default string hoga, + lagao gye to number bn jye ga aur + laga k second value string do gye to NAN show hoga matlab not a number
//    var contactNumber = +prompt("Enter Your Contact Number", +92)

// functions hamesha class k bahar bnega
//  there are two types of things in functions arrgument and parameters
// argument jo hum programming krte huwe function ko cheezen btaye aur parameter wo jo humain result ki surat mn milta hai
//  aur defined function wo hai jo user khud bnaye
//  alert is pre define function hai q k ye by default javascript bna k deti hai
// /n k baad jo bhi likhe ga wo next line mn jye ga sirf alert mn
// alert k andar html k tag kaam nhi krte

//         alert("welcome"+" "+userName+" "+fatherName+" " +contactNumber)

//  document.writeln("<h1 style='color:gray; text-align:left;'>User Name: "+userName+"</h1>")
//          document.writeln("<h1 style='color:gray; text-align:left;'>Users Ftaher Name: "+fatherName+"</h1>")
//           document.writeln("<h1 style='color:gray; text-align:left;'>Contact Number: "+contactNumber+"</h1>")

//   there are three types of operations
//   arthmetics (+,-,*,/, % (module) = reminder  )
//   logical ( && ( and), || (or), ! (not) )
//   relational( <,>,= and then so on )


// jab hum + lagye gyen to prompt se phele bhi + lage ga q k + as it is value leta hai jab k baqi sab value mn change krdete hain 
// var a = prompt ("enter your birth year"); 
// var b = 2025;
// var c = a-b;

// document.writeln("<h1 style='color:gray; text-align:left;'>Your Age: "+c+"</h1>");

//       paisa game
//         var value = +prompt("enter your value");
// document.writeln("<h1>Your Value " + value + "</h1>");

// var fivethousand = value / 5000;
// document.writeln("<h1>Five Thousands Note: " + parseInt(fivethousand) + "</h1>");

// var leftfivethousand = value % 5000;

// var oneThousand = leftfivethousand / 1000;
// document.writeln("<h1>One Thousands Note:" + parseInt(oneThousand) + "</h1>");

// var leftoneThousand = leftfivethousand % 1000;

// var fiveHundred = leftoneThousand / 500;
// document.writeln("<h1>Five Hundred Note:" + parseInt(fiveHundred) + "</h1>");

// var leftfiveHundred = leftoneThousand % 500;
// console.log("Remaining after 500 notes: " + leftfiveHundred);

// increase/decrease (increase)

// var pre = +prompt("enter your value");
// var pretwo = +prompt("enter your second value");

// var result = pre + pre++ + ++pretwo + pretwo

// document.writeln(result)

// increase/decrease (decrease)

// var post = +prompt("enter your value");
// var posttwo = +prompt("enter your second value");

// var resulttwo = post + post-- + --posttwo + --posttwo

// document.writeln(resulttwo)

var userName = prompt("Enter Your Name");
if (!isNaN(userName)) {
        alert("Plz Correct Your Name First");
} else {
        var englishMarks = +prompt("Enter Your Marks In English");
        var mathMarks, urduMarks;

        if (isNaN(englishMarks) || englishMarks === "" || englishMarks < 0 || englishMarks > 100) {
                alert("Plz Enter Correct English Marks");
        } else {
                mathMarks = +prompt("Enter Your Maths Marks");
                if (isNaN(mathMarks) || mathMarks === "" || mathMarks < 0 || mathMarks > 100) {
                        alert("Plz Enter Correct Maths Marks");
                } else {
                        urduMarks = +prompt("Enter Your Urdu Marks");
                        if (isNaN(urduMarks) || urduMarks === "" || urduMarks < 0 || urduMarks > 100) {
                                alert("Plz Enter Correct Urdu Marks");
                        } else {
                                var totalMarks = englishMarks + mathMarks + urduMarks;
                                var percentage = (totalMarks / 300) * 100;
                                var grade = "";

                                if (percentage >= 90) grade = "Grade: A1";
                                else if (percentage >= 80) grade = "Grade: A";
                                else if (percentage >= 70) grade = "Grade: B";
                                else if (percentage >= 60) grade = "Grade: C";
                                else if (percentage >= 50) grade = "Grade: D";
                                else grade = "Grade: Fail";
document.writeln('<h1 style="color:white; font-size:3em; margin:5vh ">Marksheet</h1>')
                                document.writeln(`<table border="1" style="margin:5vh auto; border:1px solid blueviolet; color:white;height:30vh; width:60vw; font-size:2em;">
                  <tr><th style="border:1px solid blueviolet;">Name</th><td style="border:1px solid blueviolet;">${userName}</td></tr>
                  <tr><th style="border:1px solid blueviolet;">English</th><td style="border:1px solid blueviolet;">${englishMarks}</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Maths</th><td style="border:1px solid blueviolet;">${mathMarks}</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Urdu</th><td style="border:1px solid blueviolet;">${urduMarks}</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Total Marks</th><td style="border:1px solid blueviolet;">300</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Obtained Marks</th><td style="border:1px solid blueviolet;">${totalMarks}</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Percentage</th><td style="border:1px solid blueviolet;">${percentage}%</td></tr>
                  <tr><th style="border:1px solid blueviolet;">Grade</th><td style="border:1px solid blueviolet;">${grade}</td></tr>
                </table>`);
                        }
                }
        }
}
