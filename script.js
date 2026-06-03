const slides = document.querySelectorAll('.slide');

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove('active');
    });

    slides[index].classList.add('active');

    const progress =
    ((index + 1) / slides.length) * 100;

    document.getElementById('progress').style.width =
    progress + "%";
}

document.getElementById('next').addEventListener('click',()=>{

    if(current < slides.length - 1){
        current++;
        showSlide(current);
    }

});

document.getElementById('prev').addEventListener('click',()=>{

    if(current > 0){
        current--;
        showSlide(current);
    }

});

document.addEventListener('keydown',(e)=>{

    if(e.key === "ArrowRight"){
        if(current < slides.length - 1){
            current++;
            showSlide(current);
        }
    }

    if(e.key === "ArrowLeft"){
        if(current > 0){
            current--;
            showSlide(current);
        }
    }

});

showSlide(current);