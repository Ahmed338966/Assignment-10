var html = document.documentElement;
var body = document.body;
var themeToggleBtn = document.getElementById('theme-toggle-button');
var themeToggleCircle = document.querySelector('.theme-toggle-circle');
var savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  html.classList.add('dark');
  themeToggleBtn.setAttribute('aria-pressed', 'true');
} else {
  html.classList.remove('dark');
  themeToggleBtn.setAttribute('aria-pressed', 'false');
}
themeToggleBtn.addEventListener('click', function() {
  html.classList.toggle('dark');
  var isDark = html.classList.contains('dark');
  themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
var sections = document.querySelectorAll('section[id]');
function updateActiveNavLink() {
  var scrollY = window.scrollY;
  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var sectionTop = section.offsetTop - 100;
    var sectionHeight = section.offsetHeight;
    var sectionId = section.getAttribute('id');
    
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      for (var j = 0; j < navLinks.length; j++) {
        var link = navLinks[j];
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      }
    }
  }
  
  if (scrollY < 100) {
    for (var k = 0; k < navLinks.length; k++) {
      var link2 = navLinks[k];
      link2.classList.remove('active');
      if (link2.getAttribute('href') === '#hero-section') {
        link2.classList.add('active');
      }
    }
  }
}
window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

for (var i = 0; i < navLinks.length; i++) {
  (function() {
    var currentLink = navLinks[i];
    currentLink.addEventListener('click', function(e) {
      var href = currentLink.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        var targetSection = document.querySelector(href);
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  })();
}
var portfolioFilters = document.querySelectorAll('.portfolio-filter');
var portfolioItems = document.querySelectorAll('.portfolio-item');
for (var i = 0; i < portfolioFilters.length; i++) {
  (function() {
    var currentFilter = portfolioFilters[i];
    currentFilter.addEventListener('click', function() {
      var filterValue = currentFilter.getAttribute('data-filter');
      for (var j = 0; j < portfolioFilters.length; j++) {
        var btn = portfolioFilters[j];
        btn.classList.remove('active');
        btn.classList.remove('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
        btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
        btn.setAttribute('aria-pressed', 'false');
      }
      currentFilter.classList.add('active');
      currentFilter.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
      currentFilter.classList.add('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
      currentFilter.setAttribute('aria-pressed', 'true');
      for (var k = 0; k < portfolioItems.length; k++) {
        (function() {
          var item = portfolioItems[k];
          var itemCategory = item.getAttribute('data-category');
          
          if (filterValue === 'all' || itemCategory === filterValue) {
            item.style.display = 'block';
            setTimeout(function() {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 10);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(function() {
              item.style.display = 'none';
            }, 300);
          }
        })();
      }
    });
  })();
}
var carousel = document.getElementById('testimonials-carousel');
var carouselIndicators = document.querySelectorAll('.carousel-indicator');
var prevBtn = document.getElementById('prev-testimonial');
var nextBtn = document.getElementById('next-testimonial');
var currentSlide = 0;
var autoPlayInterval;
var testimonialCards = document.querySelectorAll('.testimonial-card');
var totalSlides = Math.ceil(testimonialCards.length / 3);

function updateCarousel(index) {
  var slideWidth = carousel.offsetWidth;
  carousel.style.transform = 'translateX(-' + (index * slideWidth) + 'px)';
  
  for (var i = 0; i < carouselIndicators.length; i++) {
    var indicator = carouselIndicators[i];
    indicator.classList.remove('bg-accent');
    indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
    indicator.setAttribute('aria-selected', 'false');
    
    if (i === index) {
      indicator.classList.add('bg-accent');
      indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
      indicator.setAttribute('aria-selected', 'true');
    }
  }
  
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel(currentSlide);
}

if (nextBtn) {
  nextBtn.addEventListener('click', nextSlide);
}

if (prevBtn) {
  prevBtn.addEventListener('click', prevSlide);
}

for (var i = 0; i < carouselIndicators.length; i++) {
  (function() {
    var currentIndex = i;
    var indicator = carouselIndicators[i];
    indicator.addEventListener('click', function() {
      updateCarousel(currentIndex);
      resetAutoPlay();
    });
  })();
}

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 5000);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

startAutoPlay();

carousel.addEventListener('mouseenter', function() {
  clearInterval(autoPlayInterval);
});

carousel.addEventListener('mouseleave', startAutoPlay);
var touchStartX = 0;
var touchEndX = 0;

carousel.addEventListener('touchstart', function(e) {
  touchStartX = e.changedTouches[0].screenX;
});

carousel.addEventListener('touchend', function(e) {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchStartX - touchEndX > 50) {
    nextSlide();
    resetAutoPlay();
  }
  if (touchEndX - touchStartX > 50) {
    prevSlide();
    resetAutoPlay();
  }
}
var scrollToTopBtn = document.getElementById('scroll-to-top');
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove('opacity-0', 'invisible');
    scrollToTopBtn.classList.add('opacity-100', 'visible');
  } else {
    scrollToTopBtn.classList.add('opacity-0', 'invisible');
    scrollToTopBtn.classList.remove('opacity-100', 'visible');
  }
});

scrollToTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
var settingsToggle = document.getElementById('settings-toggle');
var settingsSidebar = document.getElementById('settings-sidebar');
var closeSettings = document.getElementById('close-settings');
var fontOptions = document.querySelectorAll('.font-option');
var resetSettingsBtn = document.getElementById('reset-settings');

settingsToggle.addEventListener('click', function() {
  var isOpen = settingsSidebar.style.transform === 'translateX(0px)';
  if (isOpen) {
    settingsSidebar.style.transform = 'translateX(100%)';
    settingsToggle.setAttribute('aria-expanded', 'false');
    settingsSidebar.setAttribute('aria-hidden', 'true');
  } else {
    settingsSidebar.style.transform = 'translateX(0)';
    settingsToggle.setAttribute('aria-expanded', 'true');
    settingsSidebar.setAttribute('aria-hidden', 'false');
  }
});
closeSettings.addEventListener('click', function() {
  settingsSidebar.style.transform = 'translateX(100%)';
  settingsToggle.setAttribute('aria-expanded', 'false');
  settingsSidebar.setAttribute('aria-hidden', 'true');
});
var savedFont = localStorage.getItem('selectedFont');
body.classList.add('font-' + savedFont);
for (var i = 0; i < fontOptions.length; i++) {
  var option = fontOptions[i];
  var fontName = option.getAttribute('data-font');
  
  if (fontName === savedFont) {
    option.classList.add('active');
    option.setAttribute('aria-checked', 'true');
  }
}
for (var i = 0; i < fontOptions.length; i++) {
  (function() {
    var currentOption = fontOptions[i];
    currentOption.addEventListener('click', function() {
      var selectedFont = currentOption.getAttribute('data-font');
      body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
      body.classList.add('font-' + selectedFont);
      localStorage.setItem('selectedFont', selectedFont);
      for (var j = 0; j < fontOptions.length; j++) {
        var opt = fontOptions[j];
        opt.classList.remove('active');
        opt.setAttribute('aria-checked', 'false');
      }
      currentOption.classList.add('active');
      currentOption.setAttribute('aria-checked', 'true');
    });
  })();
}
var themeColorsGrid = document.getElementById('theme-colors-grid');
var colorPalettes = [
  { name: 'Default', primary: '#6366f1', secondary: '#8b5cf6', accent: '#ec4899' },
  { name: 'babyBule', primary: '#0ea5e9', secondary: '#06b6d4', accent: '#14b8a6' },
  { name: 'green', primary: '#10b981', secondary: '#059669', accent: '#84cc16' },
  { name: 'Sunset', primary: '#f59e0b', secondary: '#ef4444', accent: '#ec4899' },
  { name: 'Red', primary: '#ef4444', secondary: '#f97316', accent: '#fb923c' }
];
for (var i = 0; i < colorPalettes.length; i++) {
  (function() {
    var palette = colorPalettes[i];
    
    var colorBtn = document.createElement('button');
    colorBtn.className = 'w-12 h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:scale-110 transition-all relative group';
    colorBtn.style.background = 'linear-gradient(135deg, ' + palette.primary + ', ' + palette.secondary + ')';
    colorBtn.setAttribute('aria-label', palette.name + ' color theme');
    colorBtn.setAttribute('type', 'button');
    
    var checkmark = document.createElement('i');
    checkmark.className = 'fa-solid fa-check absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity';
    checkmark.style.display = 'flex';
    checkmark.style.alignItems = 'center';
    checkmark.style.justifyContent = 'center';
    colorBtn.appendChild(checkmark);
    colorBtn.addEventListener('click', function() {
      document.documentElement.style.setProperty('--color-primary', palette.primary);
      document.documentElement.style.setProperty('--color-secondary', palette.secondary);
      document.documentElement.style.setProperty('--color-accent', palette.accent);
      localStorage.setItem('colorPalette', JSON.stringify(palette));
      
      var allIcons = themeColorsGrid.querySelectorAll('button i');
      for (var j = 0; j < allIcons.length; j++) {
        allIcons[j].style.opacity = '0';
      }
      checkmark.style.opacity = '1';
    });
    
    themeColorsGrid.appendChild(colorBtn);
  })();
}
var savedColors = localStorage.getItem('colorPalette');
if (savedColors) {
  var palette = JSON.parse(savedColors);
  document.documentElement.style.setProperty('--color-primary', palette.primary);
  document.documentElement.style.setProperty('--color-secondary', palette.secondary);
  document.documentElement.style.setProperty('--color-accent', palette.accent);
}
resetSettingsBtn.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', '#6366f1');
  document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
  document.documentElement.style.setProperty('--color-accent', '#ec4899');
  
  body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
  body.classList.add('font-tajawal');
  
  html.classList.remove('dark');
  
  localStorage.removeItem('colorPalette');
  localStorage.removeItem('selectedFont');
  localStorage.removeItem('theme');
  
  for (var i = 0; i < fontOptions.length; i++) {
    var opt = fontOptions[i];
    opt.classList.remove('active');
    opt.setAttribute('aria-checked', 'false');
    if (opt.getAttribute('data-font') === 'tajawal') {
      opt.classList.add('active');
      opt.setAttribute('aria-checked', 'true');
    }
  }
  
  var allColorIcons = themeColorsGrid.querySelectorAll('button i');
  for (var i = 0; i < allColorIcons.length; i++) {
    allColorIcons[i].style.opacity = i === 0 ? '1' : '0';
  }
});
var customSelects = document.querySelectorAll('.custom-select');

for (var i = 0; i < customSelects.length; i++) {
  (function() {
    var select = customSelects[i];
    var selectedText = select.querySelector('.selected-text');
    var optionsContainer = select.nextElementSibling;
    var options = optionsContainer.querySelectorAll('.custom-option');
    var chevron = select.querySelector('i');
    
    select.addEventListener('click', function(e) {
      e.stopPropagation();
      
      for (var j = 0; j < customSelects.length; j++) {
        var s = customSelects[j];
        if (s !== select) {
          s.nextElementSibling.classList.add('hidden');
          s.querySelector('i').style.transform = 'rotate(0deg)';
          s.setAttribute('aria-expanded', 'false');
        }
      }
      var isOpen = !optionsContainer.classList.contains('hidden');
      if (isOpen) {
        optionsContainer.classList.add('hidden');
        chevron.style.transform = 'rotate(0deg)';
        select.setAttribute('aria-expanded', 'false');
      } else {
        optionsContainer.classList.remove('hidden');
        chevron.style.transform = 'rotate(180deg)';
        select.setAttribute('aria-expanded', 'true');
      }
    });
    for (var j = 0; j < options.length; j++) {
      (function() {
        var option = options[j];
        option.addEventListener('click', function(e) {
          e.stopPropagation();
          var value = option.getAttribute('data-value');
          selectedText.textContent = value;
          selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
          selectedText.classList.add('text-slate-800', 'dark:text-white');
          
          optionsContainer.classList.add('hidden');
          chevron.style.transform = 'rotate(0deg)';
          select.setAttribute('aria-expanded', 'false');
        });
      })();
    }
  })();
}
document.addEventListener('click', function() {
  for (var i = 0; i < customSelects.length; i++) {
    var s = customSelects[i];
    s.nextElementSibling.classList.add('hidden');
    s.querySelector('i').style.transform = 'rotate(0deg)';
    s.setAttribute('aria-expanded', 'false');
  }
});