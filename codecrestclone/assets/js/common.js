$(document).ready(function() {
    $('.form_submit').on('click', function(e) {
        e.preventDefault();
        let number = $('#number-input').val();
        $('#number-input').val(number.replace(/^0+/, ''));
        var contryNum = $('#selected-flag').find('span').html();
        $('.contrynum').val(contryNum);

        $.ajax({
            url: baseUrl + 'contact/',
            type: 'post',
            data: $('.form').serialize(),
            dataType: 'json',
            success: function(response) {
                if (response.error == true) {
                    $('#error-name').html(response.name_error);
                    $('#error-email').html(response.email_error);
                    $('#error-phone').html(response.phone_error);
                    $('#error-message').html(response.message_error);
                } else {
                    // console.log(response);
                    $('.error-message').html('');
                    $('.form')[0].reset();
                    setTimeout(function() {
                        window.location.href = baseUrl + 'thank-you/';
                    }, 500);
                }

            },
            error: function() {
                alert('An error occurred. Please try again.');
            },
        });
    });
});
document.addEventListener("DOMContentLoaded", function() {
    const scrollers = document.querySelectorAll(".scroller");

    if (scrollers.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        addAnimation(scrollers);
    }

    function addAnimation(scrollers) {
        scrollers.forEach((scroller) => {
            scroller.setAttribute("data-animated", true);
            const scrollerInner = scroller.querySelector(".scroller__inner");

            if (scrollerInner) {
                const scrollerContent = Array.from(scrollerInner.children);
                scrollerContent.forEach((item) => {
                    const duplicatedItem = item.cloneNode(true);
                    duplicatedItem.setAttribute("aria-hidden", true);
                    scrollerInner.appendChild(duplicatedItem);
                });

                scroller.addEventListener("mouseover", () => {
                    scrollerInner.style.animationPlayState = "paused";
                });

                scroller.addEventListener("mouseout", () => {
                    scrollerInner.style.animationPlayState = "running";
                });
            }
        });
    }

    // Accordion Functionality
    const accordions = document.querySelectorAll(".faq-list .accordion-input");

    accordions.forEach((accordion) => {
        const label = accordion.closest("label");
        if (!label) return; // Ensure label exists

        const svg = label.querySelector("svg");
        if (!svg) return; // Ensure SVG exists


        const plusIcon = svg.querySelector(".plus-icon");
        const minusIcon = svg.querySelector(".minus-icon");

        if (!plusIcon || !minusIcon) return; // Ensure icons exist

        const updateIcons = (isChecked) => {
            plusIcon.style.display = isChecked ? "none" : "block";
            minusIcon.style.display = isChecked ? "block" : "none";
            label.style.backgroundColor = isChecked ? 'rgba(255,255,255,0.05)' : 'black';
            svg.style.backgroundColor = isChecked ? '#fff' : '#181E26'
            plusIcon.style.stroke = isChecked ? 'black' : 'white';
            minusIcon.style.stroke = isChecked ? "black" : "white";
        };

        updateIcons(accordion.checked);

        accordion.addEventListener("change", function() {
            updateIcons(this.checked);

            accordions.forEach((otherAccordion) => {
                if (otherAccordion !== this && otherAccordion.checked) {
                    const otherLabel = otherAccordion.closest("label");
                    if (!otherLabel) return;

                    const otherSvg = otherLabel.querySelector("svg");
                    if (!otherSvg) return;

                    const otherPlusIcon = otherSvg.querySelector(".plus-icon");
                    const otherMinusIcon = otherSvg.querySelector(".minus-icon");

                    if (!otherPlusIcon || !otherMinusIcon) return;

                    otherAccordion.checked = false;
                    otherPlusIcon.style.display = "block";
                    otherPlusIcon.style.stroke = "white";
                    otherMinusIcon.style.display = "none";
                    otherLabel.style.backgroundColor = "black";
                    otherSvg.style.backgroundColor = '#181E26'
                }
            });
        });
    });

    // Dropdown Functionality
    const dropdownButton = document.getElementById("dropdown-button");
    const dropdownMenu = document.getElementById("dropdown-menu");
    const selectedFlag = document.getElementById("selected-flag");

    if (dropdownButton && dropdownMenu && selectedFlag) {
        dropdownButton.addEventListener("click", () => {
            dropdownMenu.classList.toggle("hidden");
        });

        dropdownMenu.querySelectorAll("li").forEach((item) => {
            item.addEventListener("click", (e) => {
                const flag = e.currentTarget.getAttribute("data-flag");
                const code = e.currentTarget.getAttribute("data-code");

                if (flag && code) {
                    selectedFlag.innerHTML = `<img src="${flag}" alt="Flag" class="w-5 h-5 mr-2"> <span>${code}</span>`;
                    dropdownMenu.classList.add("hidden");
                }
            });
        });

        document.addEventListener("click", (e) => {
            if (!dropdownButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.add("hidden");
            }
        });
    }

    // Tabs Functionality
    const tabs = document.querySelectorAll(".tab-link");
    const tabContents = document.querySelectorAll(".tab-content");

    const defaultTab = document.querySelector('[data-tab="all"]');
    const defaultContent = document.getElementById("all");

    if (defaultTab && defaultContent) {
        defaultTab.classList.add("text-[#fff]", "border-b-2", "border-[#5F1EF7]");
        defaultContent.classList.remove("hidden");
        defaultContent.classList.add("fade-in");
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", function(e) {
            e.preventDefault();

            tabs.forEach((t) => {
                t.classList.remove("text-[#fff]", "border-b-2", "border-[#5F1EF7]");
            });

            this.classList.add("text-[#fff]", "border-b-2", "border-[#5F1EF7]");

            tabContents.forEach((content) => {
                content.classList.add("hidden");
                content.classList.remove("fade-in");
            });

            const tabId = this.getAttribute("data-tab");
            const activeTab = document.getElementById(tabId);
            if (activeTab) {
                activeTab.classList.remove("hidden");
                activeTab.classList.add("fade-in");
            }
        });
    });

    // Auto-Switching Tabs
    let autoTabs = document.querySelectorAll(".tab");
    let autoContents = document.querySelectorAll(".content");
    let currentIndex = 0;
    let intervalTime = 5000;
    let interval;

    function showTab(index) {
        autoTabs.forEach((tab) => {
            tab.classList.remove("active");
            tab.style.borderColor = "#767575";
        });

        autoContents.forEach((content) => {
            content.classList.add("hidden");
            content.style.opacity = "0";
        });

        if (autoTabs[index] && autoContents[index]) {
            autoTabs[index].classList.add("active");
            autoTabs[index].style.borderColor = "white";
            let activeContent = document.querySelector(`[data-content="${index + 1}"]`);
            if (activeContent) {
                activeContent.classList.remove("hidden");
                setTimeout(() => {
                    activeContent.style.opacity = "1";
                    activeContent.style.transition = "opacity 0.5s ease-in-out";
                }, 50);
            }
        }
    }

    function startAutoSwitch() {
        interval = setInterval(() => {
            currentIndex = (currentIndex + 1) % autoTabs.length;
            showTab(currentIndex);
        }, intervalTime);
    }

    function stopAutoSwitch() {
        clearInterval(interval);
    }

    if (autoTabs.length > 0) {
        startAutoSwitch();

        autoTabs.forEach((tab, index) => {
            tab.addEventListener("click", function() {
                stopAutoSwitch();
                showTab(index);
                currentIndex = index;
                startAutoSwitch();
            });

            tab.addEventListener("mouseover", stopAutoSwitch);
            tab.addEventListener("mouseout", startAutoSwitch);
        });

        autoContents.forEach((content) => {
            content.addEventListener("mouseover", stopAutoSwitch);
            content.addEventListener("mouseout", startAutoSwitch);
        });

        showTab(currentIndex);
    }
});


// slider code //

document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".card");
    // const prevBtn = document.querySelector(".prev");
    // const nextBtn = document.querySelector(".next");
    const dotsContainer = document.querySelector(".dots");

    let currentIndex = 0;
    const totalCards = cards.length;
    let isAnimating = false;

    function updateCarousel() {
        if (isAnimating) return;
        isAnimating = true;

        cards.forEach((card, index) => {
            card.classList.remove("active-card", "prev-card", "next-card", "hidden-card");

            if (index === currentIndex) {
                card.classList.add("active-card");
            } else if (index === (currentIndex - 1 + totalCards) % totalCards) {
                card.classList.add("prev-card");
            } else if (index === (currentIndex + 1) % totalCards) {
                card.classList.add("next-card");
            } else {
                card.classList.add("hidden-card");
            }
        });

        updateDots();

        setTimeout(() => {
            isAnimating = false;
        }, 600);
    }

    function updateDots() {
        dotsContainer.innerHTML = "";
        for (let i = 0; i < totalCards; i++) {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if (i === currentIndex) dot.classList.add("active-dot");
            dot.addEventListener("click", () => {
                currentIndex = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }

    // prevBtn.addEventListener("click", () => {
    //   if (isAnimating) return;
    //   currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    //   updateCarousel();
    // });

    // nextBtn.addEventListener("click", () => {
    //   if (isAnimating) return;
    //   currentIndex = (currentIndex + 1) % totalCards;
    //   updateCarousel();
    // });

    // Swipe Functionality (Mouse + Mobile)
    let startX;
    let isSwiping = false;

    function startSwipe(e) {
        startX = e.touches ? e.touches[0].clientX : e.clientX;
        isSwiping = true;
    }

    function moveSwipe(e) {
        if (!isSwiping || isAnimating) return;
        const moveX = e.touches ? e.touches[0].clientX : e.clientX;
        const diffX = startX - moveX;

        if (diffX > 50) {
            isSwiping = false;
            currentIndex = (currentIndex + 1) % totalCards;
            updateCarousel();
        } else if (diffX < -50) {
            isSwiping = false;
            currentIndex = (currentIndex - 1 + totalCards) % totalCards;
            updateCarousel();
        }
    }

    function endSwipe() {
        isSwiping = false;
    }

    const carousel = document.querySelector(".carousel");
    if (carousel) {
        carousel.addEventListener("mousedown", startSwipe);
        carousel.addEventListener("mousemove", moveSwipe);
        carousel.addEventListener("mouseup", endSwipe);
        carousel.addEventListener("mouseleave", endSwipe);

        carousel.addEventListener("touchstart", startSwipe);
        carousel.addEventListener("touchmove", moveSwipe);
        carousel.addEventListener("touchend", endSwipe);
        updateCarousel();
    }
});


// slider code //  



document.addEventListener("DOMContentLoaded", function() {
    let counters = document.querySelectorAll(".counter");
    let section = document.getElementById("counterSection");

    if (!section || counters.length === 0) return;

    let started = false;

    function startCounter() {
        counters.forEach(counter => {
            let targetAttr = counter.getAttribute("data-target").trim();
            let isPercent = targetAttr.includes("%");

            // Extract number part
            let numericTarget = parseFloat(targetAttr.replace(/[^\d.]/g, ""));
            if (isNaN(numericTarget)) return;

            let count = 0;
            let speed = numericTarget / 400;

            let updateCount = () => {
                if (count < numericTarget) {
                    count += speed;
                    let displayValue = Math.ceil(count) + (isPercent ? "%" : "") + "+";
                    counter.textContent = displayValue;
                    requestAnimationFrame(updateCount);
                } else {
                    let finalValue = numericTarget + (isPercent ? "%" : "") + "+";
                    counter.textContent = finalValue;
                }
            };
            updateCount();
        });
    }

    let observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                startCounter();
                started = true;
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(section);
});



function hideElementMobile() {
    let element = document.querySelectorAll('.section_remove');
    if (window.innerWidth < 640) {
        element.forEach(elements => {
            elements.remove();
        });
    }
}

document.addEventListener('DOMContentLoaded', hideElementMobile);
window.addEventListener('resize', hideElementMobile);




// let mybutton = document.getElementById('myBtn');

// window.onscroll = function () {
//     scrollFunction()
// };
// function scrollFunction() {
//     if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
//         mybutton.style.display = "block"
//     } else {
//         mybutton.style.display = "none"
//     }
// };
// function topFunction() {
//     window.scrollTo({
//         top: 0,
//         behavior: "smooth"
//     });
// }




document.addEventListener("DOMContentLoaded", function() {

    const counterss = document.querySelectorAll(".counterss");

    const suffix = ["%", "+", "+", ""]; // suffix for each counter

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.getAttribute("data-target");
                const index = [...counterss].indexOf(counter);

                let count = 0;
                const speed = 200;

                const updateCount = () => {
                    const increment = target / speed;

                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count) + suffix[index];
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.innerText = target + suffix[index];
                    }
                };

                updateCount();

                observer.unobserve(counter);

            }

        });
    }, {
        threshold: 0.5
    });

    counterss.forEach(counter => {
        observer.observe(counter);
    });

});