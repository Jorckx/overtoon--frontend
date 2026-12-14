	// https://swiperjs.com/swiper-api#parameters

import { FreeMode, Mousewheel, Pagination, Scrollbar } from 'swiper/modules'
import type { SwiperOptions } from 'swiper/types';
const modules = [FreeMode, Pagination, Scrollbar, Mousewheel]

// for image gallery's >> already set as default
export const defaultParams: SwiperOptions = {
	slidesPerView: 1,
	spaceBetween: 0,
	loop: true,
	centeredSlides: true,
	grabCursor: false,
	speed: 0,
	navigation: {
   	nextEl: ".swiper-next",
   	prevEl: ".swiper-prev",
 	},
	direction: 'horizontal',
  modules: modules,
  freeMode:  false,
	keyboard: {
		enabled: true,
		onlyInViewport: true
	},
};
// for image gallery's >> already set as default
export const sliderParams: SwiperOptions = {
	slidesPerView: 'auto',
	spaceBetween: 0,
	loop: true,
	centeredSlides: true,
	grabCursor: false,
	speed: 0,
	navigation: {
   	nextEl: ".swiper-next",
   	prevEl: ".swiper-prev",
 	},
	direction: 'horizontal',
  modules: modules,
  freeMode:  false,
	keyboard: {
		enabled: true,
		onlyInViewport: true
	},
};

// cards
export const cardParams: SwiperOptions = {
		slidesPerView: 'auto',
		spaceBetween: 6,
		loop: true,
		centeredSlides: true,
		freeMode: {
			enabled: true,
      momentum: false, // no easing after drag/wheel
			sticky: false,
		},
		grabCursor: true,
		speed: 16000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
		navigation: {
     	nextEl: ".swiper-next",
     	prevEl: ".swiper-prev",
   	},
		direction: 'horizontal',
    mousewheel: {
      enabled: true,
      sensitivity: 0.8,
    },
		modules: modules,
		keyboard: {
			enabled: true,
			onlyInViewport: false
		},
	};
export const cardParamsArchive: SwiperOptions = {
		slidesPerView: 'auto',
		spaceBetween: 6,
		loop: true,
		centeredSlides: false,
		freeMode: {
			enabled: false,
      momentum: false, // no easing after drag/wheel
			sticky: false,
		},
		grabCursor: false,
		// speed: 13000,
  //   autoplay: {
  //     delay: 0,
  //     disableOnInteraction: false,
  //   },
		navigation: {
     	nextEl: ".swiper-next",
     	prevEl: ".swiper-prev",
   	},
		direction: 'horizontal',
    // mousewheel: {
    //   enabled: true,
    //   sensitivity: 0.8,
    // },
		modules: modules,
		keyboard: {
			enabled: true,
			onlyInViewport: false
		},
	};
// cards
export const homeSwiper: SwiperOptions = {
		slidesPerView: 2,
		spaceBetween: 6,
		loop: true,
		centeredSlides: true,
		// freeMode: {
		// 	enabled: true,
  //     momentum: false, // no easing after drag/wheel
		// 	sticky: false,
		// },
		grabCursor: false,
		speed: 20000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
		navigation: {
     	nextEl: ".swiper-next",
     	prevEl: ".swiper-prev",
   	},
		direction: 'horizontal',
    // mousewheel: {
    //   enabled: true,
    //   sensitivity: 0.8,
    // },
		modules: modules,
		keyboard: {
			enabled: false,
			onlyInViewport: false
		},
	};
export const aboutSwiper: SwiperOptions = {
		slidesPerView: 'auto',
		spaceBetween: 6,
		loop: true,
		centeredSlides: true,
		freeMode: {
			enabled: true,
      momentum: false, // no easing after drag/wheel
			sticky: false,
		},
		grabCursor: false,
		navigation: {
     	nextEl: ".swiper-next",
     	prevEl: ".swiper-prev",
   	},
		direction: 'horizontal',
    // mousewheel: {
    //   enabled: true,
    //   sensitivity: 0.8,
    // },
		modules: modules,
		keyboard: {
			enabled: true,
			onlyInViewport: false
		},
	};
