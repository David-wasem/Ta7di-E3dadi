let counter1 = 0;
let counter2 = 0;
let counter3 = 0;
const Counterdiv1 = document.getElementById("in1");
const Counterdiv2 = document.getElementById("in2");
const Counterdiv3 = document.getElementById("in3");
const right = document.getElementById("right");
const wrong = document.getElementById("wrong");
const originalColor = Counterdiv1.style.borderColor;

function increment_fun1() {
    counter1++;
    Counterdiv1.textContent = counter1;
    changeBorderColor(Counterdiv1, "#00ff00");
    Sound(right);
}

function decrement_fun1() {
    counter1--;
    Counterdiv1.textContent = counter1;
    changeBorderColor(Counterdiv1, "#ff0000");
    Sound(wrong);
}

function increment_fun2() {
    counter2++;
    Counterdiv2.textContent = counter2;
    changeBorderColor(Counterdiv2, "#00ff00");
    Sound(right);
}

function decrement_fun2() {
    counter2--;
    Counterdiv2.textContent = counter2;
    changeBorderColor(Counterdiv2, "#ff0000");
    Sound(wrong);
}

function increment_fun3() {
    counter3++;
    Counterdiv3.textContent = counter3;
    changeBorderColor(Counterdiv3, "#00ff00");
    Sound(right);
}

function decrement_fun3() {
    counter3--;
    Counterdiv3.textContent = counter3;
    changeBorderColor(Counterdiv3, "#ff0000");
    Sound(wrong);
}


function changeBorderColor(element, color) {
    element.style.borderColor = color;
    setTimeout(() => {
        element.style.borderColor = originalColor || ""; 
    }, 2000); 
}

function Sound(sound){
    sound.play();
}



