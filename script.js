//FAQ
document.querySelectorAll(".faq-question")
.forEach(item=>{

item.addEventListener("click",()=>{

item.parentElement.classList.toggle("active");

});

});

// SCROWLLER
const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});


document.querySelectorAll(".reveal")
.forEach(el=>observer.observe(el));



// COUNTER
const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

const target = Number(counter.dataset.target);

let count = 0;

function update(){

count += target / 80;

if(count < target){

counter.innerText = Math.floor(count);

requestAnimationFrame(update);

}

else{

counter.innerText = target;

}

}

update();

});
