const visual_list = new Swiper(".visual_list", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼종류
        clickable: true, //클릭여부
    },
    loop: true,
})

// system
const system_list = new Swiper(".system_list", {
    slidesPerView: 1, //한줄에 보이는 슬라이드 갯수
    spaceBetween: 30, //슬라이드 사이의 간격
    breakpoints: { // min-width로 계산
        0: {
            slidesPerView: 1,
        },
        880: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3,
        },
    },
    autoplay: { //자동슬라이드
        delay: 3000, //3초
        disableOnInteraction: false,
    },
})