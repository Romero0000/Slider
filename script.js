const images = [
    'https://storage-api.petstory.ru/resize/1000x1000x80/af/a6/19/afa61982f772448a9e22711b51121252.jpeg',
    'https://gala-cat.ru/_nw/1/60257453.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKw0UhIaqGpDVvjz1BC2E2hpsGEYqJfQ6mLmBs1d97ZZ7RX4KnXtbZkXkW&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyH12oHL6Rs6GtDQ5PS7qNxorpo4J4VwqggdRosmsyJQ&s=10',
    'https://www.m24.ru/b/d/nBkSUhL2gVMkn8-0PqzJrMCqzJ3w-pun2XyQ2q2C_2OZcGuaSnvVjCdg4M4S7FjDvM_AtC_QbIk8W7zj1GdwKSGT_w=NWGtprpGA6b7Cy2657h8rw.jpg',
    'https://cdnn21.img.ria.ru/images/138198/10/1381981048_0:612:2000:1745_650x0_80_0_0_c901e1233369655b08cc9014000b4419.jpg'

];

const slider = document.querySelector('[data-slider]');
const prev = document.querySelector('[data-prev]');
const next = document.querySelector('[data-next]');

let currentIndex = 0;

const setupSlides = () =>{
    images.forEach((imageUrl, index) =>{
        const img = document.createElement('img');
        img.src = imageUrl;
        img.dataset.index = index;
        img.className = 'slider-img';
        img.alt = `slide ${index + 1}`;

        slider.appendChild(img);
    })
    const firstClone = slider.firstElementChild.cloneNode(true);
    const lastClone = slider.lastElementChild.cloneNode(true);

    slider.appendChild(firstClone);
    slider.insertBefore(lastClone,slider.firstChild);
}
const initSlider = ()=>{
    const slideWidth = slider.firstElementChild.offsetWidth;
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`
}

const goToNextSlide = ()=>{
    const slideWidth = slider.firstElementChild.offsetWidth;
    currentIndex++;
    slider.style.transition = 'translate 0.5s ease-in-out'
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`

    if (currentIndex>= images.length) {
        next.disabled = true;
    }

    slider.addEventListener(
        'transitionend',
        ()=>{
            if(currentIndex >=images.length){
                currentIndex = 0;
                slider.style.transition = 'none';
                slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`
                next.disabled = false;
            }
        },
        {once: true}
    )
}
const goToPrevSlide = ()=>{
    const slideWidth = slider.firstElementChild.offsetWidth;
    currentIndex--;
    slider.style.transition = 'translate 0.5s ease-in-out'
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`

    slider.addEventListener(
        'transitionend',
        ()=>{
            if(currentIndex < 0){
                currentIndex = images.length - 1;
                slider.style.transition = 'none';
                slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`
            }
        },
        { once: true}
    )
}


next.addEventListener('click',goToNextSlide);
prev.addEventListener('click',goToPrevSlide);



setupSlides();
initSlider();

window.addEventListener('resize', initSlider)