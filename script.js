

// 1

function powerB (a, b) {
    let result = 1;
    
    for(let i = 0; i < b; i++) {
        result = result * a;
    }
    
    return `Value of ${a} is raised to ${b} = ${result}` ;
};

console.log( powerB(2, 3));

// 4

function  average (subject1 , subject2, subject3) {

    let getTotal = subject1 + subject2 + subject3;

    let numOfSubject = 3;

    let average = getTotal / numOfSubject;

    return `Student Average Marks per Subject ${average.toFixed(2)}`


}

function percentage (subject1, subject2, subject3) {
    let getTotalMarks = subject1 + subject2 + subject3;
    let totalMarks = 300;
    let percentage = getTotalMarks/totalMarks * 100;
    
    return `Student Percentage is ${percentage.toFixed(2

    )}`
};


function showResult() {
    console.log(average(80, 60, 75));
    console.log(percentage(80,60,75));

};

showResult();


//

let sentence = 'Today I saw A small bird and I felt happy because A gentle breeze made I smile during our quiet morning walk OUTSIDE today again.'

function deleteVowels(sentence) {
    // Convert sentence to lowercase (optional)
    sentence = sentence.toLowerCase();

    // Convert sentence to array of characters
    let chars = sentence.split('');

    // Loop backwards so removing characters doesn't skip anything
    for (let i = chars.length - 1; i >= 0; i--) {
        switch (chars[i]) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
                chars.splice(i, 1); // Remove vowel at index i
                break;
        }
    }

    // Join array back into a string
    return chars.join('');
}

// Example usage
console.log(deleteVowels(sentence))


/////////////////////////////////////////////////////////////////
// 9

let overTimeRate = 12; // per hours
let overTimeHours = 0;

    function calculateOverTime (workingHours) {
        if (workingHours > 40 ) {
            overTimeHours = workingHours - 40;
            overTimeHours = Math.floor(overTimeHours);
            let overTimeToBePaid = overTimeHours * overTimeRate;
            
            return `Additional working Hours ${overTimeHours} & over Time amount is Rs. ${overTimeToBePaid} only`
        } else {
            return `No overtime  Working Hours : : ${workingHours}`
        }
    }


console.log(calculateOverTime(47));

/////////////////////////////////////////////////////////////////
// 10

function calculateNotes() {

    // Step 1: Take amount input from keyboard
    let amount = prompt("Enter the amount to withdraw:");

    // Step 2: Convert input string to number
    amount = Number(amount);

    // Step 3: Calculate number of 100 rupee notes
    let hundredNotes = Math.floor(amount / 100);
    amount = amount % 100;

    // Step 4: Calculate number of 50 rupee notes
    let fiftyNotes = Math.floor(amount / 50);
    amount = amount % 50;

    // Step 5: Calculate number of 10 rupee notes
    let tenNotes = Math.floor(amount / 10);

    // Step 6: Display final result
    console.log(
        "You will have " +
        hundredNotes + " hundred notes " +
        fiftyNotes + " 50 notes & " +
        tenNotes + " 10 rupee notes"
    );
}

