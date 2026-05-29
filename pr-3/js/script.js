     // Question 1

    let myColor = ["Red", "Green", "White", "Black"];

    document.getElementById("Question1").innerText =
        "Q-1. Write a simple JavaScript program to print expected Output using following array.";

    document.getElementById("Question1-value").innerText =
        "Array : " + myColor;

    let output1 =
        myColor.join(",") + "\n" +
        myColor.join("+") + "\n" +
        myColor.slice(0, 3).join(",") + "\n" +
        myColor.slice(0, 1).join(",") + "\n" +
        myColor.slice(1, 3).join(",") + "\n";

    myColor.push("Orange");

    output1 += myColor.join(",");

    document.getElementById("Question1-ans").innerText =
        "Answer :\n" + output1;



    // Question 2 

    let numbers2 = [10, 20, 30, 40, 50];

    document.getElementById("Question2").innerText =
        "Q-2. Write a JavaScript program to get sum of all array elements using for loop and foreach loop.";

    document.getElementById("Question2-value").innerText =
        "Array : " + numbers2;

    let sumFor = 0;

    for(let i = 0; i < numbers2.length; i++){
        sumFor += numbers2[i];
    }

    let sumForEach = 0;

    numbers2.forEach(function(value){
        sumForEach += value;
    });

    document.getElementById("Question2-ans").innerText =
        "Answer :\nUsing For Loop Sum : " + sumFor +
        "\nUsing Foreach Loop Sum : " + sumForEach;


      // Question 3

    let arr3 = [45, 12, 78, 3, 99, 24];

    document.getElementById("Question3").innerText =
        "Q-3. Write a JavaScript program to print maximum and minimum value of given array using function and logic.";

    document.getElementById("Question3-value").innerText =
        "Array : " + arr3;

    function findMax(array){

        let max = array[0];

        for(let i = 1; i < array.length; i++){

            if(array[i] > max){
                max = array[i];
            }

        }

        return max;
    }

    function findMin(array){

        let min = array[0];

        for(let i = 1; i < array.length; i++){

            if(array[i] < min){
                min = array[i];
            }

        }

        return min;
    }

    document.getElementById("Question3-ans").innerText =
        "Answer :\nMaximum Value : " + findMax(arr3) +
        "\nMinimum Value : " + findMin(arr3);



     // Question 4

    let letters = ['A','B','C','D','E'];

    document.getElementById("Question4").innerText =
        "Q-4. Write a JavaScript program for convert all array element in ASCII value.";

    document.getElementById("Question4-value").innerText =
        "Array : " + letters;

    let asciiValues = [];

    for(let i = 0; i < letters.length; i++){

        asciiValues.push(letters[i].charCodeAt(0));

    }

    document.getElementById("Question4-ans").innerText =
        "Answer :\nASCII Values : " + asciiValues;



     // Question 5

    let numbers5 = [-23,-20,-17,-12,-5,0,1,5,12,19,20];

    document.getElementById("Question5").innerText =
        "Q-5. Write a JavaScript program for remove negative values using the filter array function.";

    document.getElementById("Question5-value").innerText =
        "Array : " + numbers5;

    let positiveNumbers = numbers5.filter(function(value){

        return value >= 0;

    });

    document.getElementById("Question5-ans").innerText =
        "Answer :\nAfter Removing Negative Values : " + positiveNumbers;



     // Question 6
    let arr6 = [2,5,6,3,8,9];

    document.getElementById("Question6").innerText =
        "Q-6. Write a JavaScript program using array map() method and return the square of array element.";

    document.getElementById("Question6-value").innerText =
        "Array : " + arr6;

    let squareArray = arr6.map(function(value){

        return value * value;

    });

    document.getElementById("Question6-ans").innerText =
        "Answer :\nSquare Array : " + squareArray;



     // Question 7

    let numbers7 = [23,20,17,12,5,0,1,5,12,19,20];

    document.getElementById("Question7").innerText =
        "Q-7. Write a JavaScript program for sort array in ascending descending.";

    document.getElementById("Question7-value").innerText =
        "Array : " + numbers7;

    let ascending = [...numbers7].sort((a,b) => a-b);
    let descending = [...numbers7].sort((a,b) => b-a);

    document.getElementById("Question7-ans").innerText =
        "Answer :\nAscending : " + ascending +
        "\nDescending : " + descending;



     // Question 8

    let words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];

    document.getElementById("Question8").innerText =
        "Q-8. Write a JavaScript program which filters out any string which is less than 8 characters.";

    document.getElementById("Question8-value").innerText =
        "Array : " + words;

    let longWords = words.filter(function(value){

        return value.length >= 8;

    });

    document.getElementById("Question8-ans").innerText =
        "Answer :\nFiltered Words : " + longWords;



     // Question 9

    document.getElementById("Question9").innerText =
        "Q-9. Write a JavaScript program to print expected output for following string.";

    document.getElementById("Question9-value").innerText =
        'x = "airplane"\n' +
        'x = "oxoxoxox"\n' +
        'x = "A New Java Book"';

    let x1 = "airplane";
    let x2 = "oxoxoxox";
    let x3 = "A New Java Book";

    let output9 =
        "Output 1 : " + x1.charAt(2) + "\n" +
        "Output 2 : " + x2.replaceAll("x","X") + "\n" +
        "Lowercase : " + x3.toLowerCase() + "\n" +
        "Uppercase : " + x3.toUpperCase();

    document.getElementById("Question9-ans").innerText =
        "Answer :\n" + output9;



     // Question 10

    let arr10 = [10,20,30,40,50];

    document.getElementById("Question10").innerText =
        "Q-10. Write a JavaScript program for array reverse.";

    document.getElementById("Question10-value").innerText =
        "Array : " + arr10;

    let reverseArray = [...arr10].reverse();

    document.getElementById("Question10-ans").innerText =
        "Answer :\nReverse Array : " + reverseArray;



     // Question 11

    let arr11 = [10,20,30,40,50];
    let findValue = 30;

    document.getElementById("Question11").innerText =
        "Q-11. Write a JavaScript program for check value is found or not.";

    document.getElementById("Question11-value").innerText =
        "Array : " + arr11;

    let result11 = arr11.includes(findValue);

    document.getElementById("Question11-ans").innerText =
        "Answer :\nValue " + findValue + " Found : " + result11;



     // Question 12

    let myName = "Shreya";

    document.getElementById("Question12").innerText =
        "Q-12. Write a JavaScript program for print your name and write the no of total character.";

    document.getElementById("Question12-value").innerText =
        "Name : " + myName;

    document.getElementById("Question12-ans").innerText =
        "Answer :\nTotal Characters : " + myName.length;

 // Question 13


    let text13 = "I often take a walk with my dog in the evening. His dog follows him everywhere. I don't feed my dog in the morning";

    document.getElementById("Question13").innerText =
        "Q-13. Write a JavaScript program given this output using replace concept.";

    document.getElementById("Question13-value").innerText =
        "Input : " + text13;

    let replacedText = text13.replaceAll("dog","cat");

    document.getElementById("Question13-ans").innerText =
        "Answer :\n" + replacedText;



    // Question 14

    let text14 = "Hire the top 1% freelance developers";

    document.getElementById("Question14").innerText =
        "Q-14. Write a JavaScript program convert string to array.";

    document.getElementById("Question14-value").innerText =
        "Input : " + text14;

    let array14 = text14.split(" ").slice(0,4);

    document.getElementById("Question14-ans").innerText =
        "Answer :\n" + JSON.stringify(array14);



    // Question 15
 

    let arr15 = ['5', 32, 'Daniel'];

    document.getElementById("Question15").innerText =
        "Q-15. Write a JavaScript program convert array to string.";

    document.getElementById("Question15-value").innerText =
        "Input : " + arr15;

    let string15 = arr15.toString();

    document.getElementById("Question15-ans").innerText =
        "Answer :\n" + string15;