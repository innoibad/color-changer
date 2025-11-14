

var main = document.createElement('div.main')
main.style.display = 'flex'
main.style.flexDirection = ' column'
main.style.alignItems = ' center'
main.style.justifyContent = ' center'
document.body.appendChild(main)


var heading = document.createElement('h1')
heading.innerHTML= 'Background Color : white' 
heading.style.backgroundColor = 'black';
heading.style.color = "white";
heading.style.margin=" 190px auto 60px";
heading.style.padding = "10px 20px";
heading.style.width = "45%";
heading.style.fontSize = '40px'
main.appendChild(heading)

var button = document.createElement('button')
button.innerHTML = 'Click Me'
button.style.display = 'flex'
button.style.justifyContent = 'center'
button.style.width = "10%";
button.style.padding = '10px'
button.style.border = '2px solid black'
button.style.borderRadius = '9px'
button.style.fontSize = '18px'
main.appendChild(button)

let count = 0

let colors = ["red", "blue", "green", "orange", "purple" , 'white']

button.addEventListener("click", function(){
    
    heading.innerHTML= `Background Color : ${colors[count]}` 
    document.body.style.background = colors[count]
    
    count == colors.length -1 ? (count = 0): count++ ;
} )







heading.style.whiteSpace = "nowrap";  // ek line mein text rahe
heading.style.overflow = "hidden";    // extra text cut ho jaye
heading.style.textOverflow = "ellipsis"; // agar text bohot lamba ho to "..." dikhe
heading.style.textAlign = "center";
heading.style.width = "70%";  



function responsiveAdjust() {
    if (window.innerWidth < 500) {
        heading.style.fontSize = '6vw';
        button.style.fontSize = '5vw';
        button.style.width = '60%';
    } else {
        heading.style.fontSize = '5vw';
        button.style.fontSize = '4vw';
        button.style.width = '40%';
    }
}

responsiveAdjust()