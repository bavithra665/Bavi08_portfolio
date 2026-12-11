 AOS.init({
 	duration: 800,
 	easing: 'slide'
 });

(function($) {

	"use strict";

	$(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll'
  });


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// Scrollax
   $.Scrollax();



   // Burger Menu
	var burgerMenu = function() {

		$('body').on('click', '.js-fh5co-nav-toggle', function(event){

			event.preventDefault();

			if ( $('#ftco-nav').is(':visible') ) {
				$(this).removeClass('active');
			} else {
				$(this).addClass('active');	
			}

			
			
		});

	};
	burgerMenu();


	var onePageClick = function() {


		$(document).on('click', '#ftco-nav a[href^="#"]', function (event) {
	    event.preventDefault();

	    var href = $.attr(this, 'href');

	    $('html, body').animate({
	        scrollTop: $($.attr(this, 'href')).offset().top - 70
	    }, 500, function() {
	    	// window.location.hash = href;
	    });
		});

	};

	onePageClick();
	

	var carousel = function() {
		$('.home-slider').owlCarousel({
	    loop:true,
	    autoplay: true,
	    margin:0,
	    animateOut: 'fadeOut',
	    animateIn: 'fadeIn',
	    nav:false,
	    autoplayHoverPause: false,
	    items: 1,
	    navText : ["<span class='ion-md-arrow-back'></span>","<span class='ion-chevron-right'></span>"],
	    responsive:{
	      0:{
	        items:1
	      },
	      600:{
	        items:1
	      },
	      1000:{
	        items:1
	      }
	    }
		});
	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		// 	 timer;
		// clearTimeout(timer);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		// $this.find('.dropdown-menu').addClass('animated-fast fadeInUp show');
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			// timer;
		// timer = setTimeout(function(){
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			// $this.find('.dropdown-menu').removeClass('animated-fast fadeInUp show');
			$this.find('.dropdown-menu').removeClass('show');
		// }, 100);
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	// scroll
	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.ftco_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();

	

	var counter = function() {
		
		$('#section-counter, .hero-wrap, .ftco-counter, .ftco-about').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
						console.log(num);
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();


	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();

	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] // Will preload 0 - before current, and 1 after the current image
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300 // don't foget to change the duration also in CSS
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });





})(jQuery);

(function() {
	var contactForm = document.getElementById('contact-form');

	if (!contactForm) {
		return;
	}

	var contactSubmit = document.getElementById('contact-submit');
	var contactStatus = document.getElementById('contact-form-status');
	var emailJsConfig = {
		serviceId: 'service_ny4ftp6',
		templateId: 'template_4gflx8x',
		publicKey: 'tiXXkP8ox3Wb_HoBd'
	};

	function showStatus(message, isError) {
		contactStatus.textContent = message;
		contactStatus.classList.toggle('text-danger', isError);
		contactStatus.classList.toggle('text-success', !isError);
		contactStatus.hidden = false;
	}

	contactForm.addEventListener('submit', async function(event) {
		event.preventDefault();

		var nameField = contactForm.querySelector('[name="name"]');
		var emailField = contactForm.querySelector('[name="email"]');
		var subjectField = contactForm.querySelector('[name="subject"]');
		var messageField = contactForm.querySelector('[name="message"]');
		var name = nameField.value.trim();
		var email = emailField.value.trim();
		var subject = subjectField.value.trim();
		var message = messageField.value.trim();

		if (!name || !email || !subject || !message) {
			showStatus('Please complete all fields before sending.', true);
			return;
		}

		if (!emailField.checkValidity()) {
			emailField.reportValidity();
			showStatus('Please enter a valid email address.', true);
			return;
		}

		if (
			emailJsConfig.serviceId === 'YOUR_EMAILJS_SERVICE_ID' ||
			emailJsConfig.templateId === 'YOUR_EMAILJS_TEMPLATE_ID' ||
			emailJsConfig.publicKey === 'YOUR_EMAILJS_PUBLIC_KEY'
		) {
			showStatus('Email sending is not configured yet. Add your EmailJS Service ID, Template ID, and Public Key in js/main.js.', true);
			return;
		}

		if (!window.emailjs) {
			showStatus('EmailJS could not be loaded. Check your internet connection and try again.', true);
			return;
		}

		contactSubmit.disabled = true;
		showStatus('Sending your message...', false);

		try {
			window.emailjs.init({ publicKey: emailJsConfig.publicKey });
			var response = await window.emailjs.send(
				emailJsConfig.serviceId,
				emailJsConfig.templateId,
				{
					from_name: name,
					from_email: email,
					subject: subject,
					message: message
				}
			);

			if (!response || response.status < 200 || response.status >= 300) {
				throw new Error('EmailJS did not confirm successful delivery.');
			}

			contactForm.reset();
			showStatus('Your message was sent successfully. Thank you for reaching out!', false);
		} catch (error) {
			var errorDetail = error && (
				error.text ||
				error.message ||
				(error.status ? 'EmailJS returned HTTP ' + error.status + '.' : '')
			);
			console.error('EmailJS contact form submission failed:', {
				status: error && error.status,
				detail: errorDetail,
				error: error
			});
			var errorMessage = errorDetail
				? 'Sorry, your message could not be sent: ' + errorDetail
				: 'Sorry, your message could not be sent. Please try again later.';
			showStatus(errorMessage, true);
		} finally {
			contactSubmit.disabled = false;
		}
	});
})();

