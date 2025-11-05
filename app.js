let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const totalSlides = slides.length;

        function showSlide(index) {
         
            slides.forEach(slide => {
                slide.classList.remove('active');
            });

           
            dots.forEach(dot => {
                dot.classList.remove('active');
            });

           
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        function goToSlide(index) {
            currentSlide = index;
            showSlide(currentSlide);
        }

        setInterval(nextSlide, 2000);


        const tabBtns = document.querySelectorAll('.tab-btn');
        const whoContents = document.querySelectorAll('.who-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                
                tabBtns.forEach(b => b.classList.remove('active'));
                
               
                this.classList.add('active');
              
                const contentId = 'content-' + this.getAttribute('data-content');
                
               
                whoContents.forEach(content => {
                    content.classList.remove('active');
                });
                
            
                document.getElementById(contentId).classList.add('active');
            });
        });