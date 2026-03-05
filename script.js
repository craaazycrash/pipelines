// Handles expanding and collapsing FAQ items.
// When a FAQ question is clicked, it expands that item
// and collapses all other FAQ items to keep only one open.    
    function toggleFAQ(element) {
      const faqItem = element.parentElement;
      const isExpanded = faqItem.classList.contains('expanded');
      
       // Close all FAQ items 
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('expanded');
      });
      // Open the clicked FAQ item if it was previously closed
      if (!isExpanded) {
        faqItem.classList.add('expanded');
      }
    }

// Adds click functionality to each process step.
// When clicked, it highlights the selected step and
// updates the title and description of the process section.
    document.querySelectorAll('.process-step').forEach((step, index) => {
      step.addEventListener('click', () => {
        // Remove active state from all steps
        document.querySelectorAll('.process-step').forEach(s => s.classList.remove('active'));
        // Add active state to clicked step
        step.classList.add('active');
        // Titles corresponding to each process step
        const titles = [
          'High-Grade Raw Material Selection',
          'Precision Extrusion Process',
          'Advanced Cooling System',
          'Accurate Sizing Control',
          'Comprehensive Quality Testing',
          'Product Marking & Identification',
          'Precision Cutting Operations',
          'Secure Packaging & Storage'
        ];
        // Descriptions corresponding to each process step
        const descriptions = [
          'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
          'State-of-the-art extrusion technology melts and shapes the HDPE material into precise pipe dimensions.',
          'Controlled cooling process ensures optimal material properties and dimensional stability.',
          'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.',
          'Rigorous testing protocols verify pressure ratings, dimensional accuracy, and material properties.',
          'Clear marking system provides traceability and specification information for each pipe.',
          'Precision cutting to exact lengths as per customer requirements and industry standards.',
          'Secure packaging protects pipes during transport and storage, maintaining quality integrity.'
        ];
        
        // Update the process content dynamically based on selected step
        document.querySelector('.process-content-title').textContent = titles[index];
        document.querySelector('.process-content-description').textContent = descriptions[index];
      });
    });


// Initializes draggable sliders for applications and testimonials sections.
// Allows users to click and drag horizontally to scroll through items.
    function initSliders() {
      // Select both slider containers
      const sliders = document.querySelectorAll('.applications-slider, .testimonials-slider');
      
      sliders.forEach(slider => {
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
          isDown = true;
          startX = e.pageX - slider.offsetLeft;
          scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
          isDown = false;
        });

        slider.addEventListener('mouseup', () => {
          isDown = false;
        });

        slider.addEventListener('mousemove', (e) => {
          if (!isDown) return;
          e.preventDefault();
          const x = e.pageX - slider.offsetLeft;
          const walk = (x - startX) * 2;
          slider.scrollLeft = scrollLeft - walk;
        });
      });
    }


// Handles CTA form submission and prevents page reload
// Displays confirmation message to the user
    document.querySelector('.cta-form').addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your inquiry! We will contact you soon.');
    });


// Handles catalogue request button click
// Prevents default form behavior and shows confirmation alert
    document.querySelector('.catalogue-form button').addEventListener('click', (e) => {
      e.preventDefault();
      alert('Catalogue request submitted! Check your email shortly.');
    });


// Ensures slider functionality initializes after DOM content loads
    document.addEventListener('DOMContentLoaded', initSliders);
// Toggles mobile navigation menu when hamburger icon is clicked
    document.querySelector('.hamburger').addEventListener('click', () => {
      const navMenu = document.querySelector('.nav-menu');
      navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    const slides = [
    '/assets/Frame 2147223897 (1).png',
    '/assets/Frame 2147223897 (1).png',
    '/assets/Frame 2147223897 (1).png',
    '/assets/Frame 2147223897 (1).png',
    '/assets/Frame 2147223897 (1).png',
    '/assets/Frame 2147223897 (1).png'
  ];
  let current = 0;

  function updateCarousel() {
    const img = document.getElementById('mainImg');
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.25s';
    setTimeout(() => {
      img.src = slides[current];
      img.style.opacity = '1';
    }, 200);

    document.querySelectorAll('.thumb').forEach((t, i) => {
      t.classList.toggle('active', i === current);
    });
  }

  function changeSlide(dir) {
    current = (current + dir + slides.length) % slides.length;
    updateCarousel();
  }

  function selectSlide(idx) {
    current = idx;
    updateCarousel();
  }