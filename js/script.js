
// ==========================================
// 1. STYLE PARAGRAPH
// ==========================================

// Finds paragraph and button using their HTML IDs.
const styledParagraph = document.getElementById("styledParagraph");
const styleButton = document.getElementById("styleButton");

// Check that both elements exist before adding an event listener.
if (styledParagraph && styleButton) {

    // Button takes click inputs.
    styleButton.addEventListener("click", function () {

        // Change the paragraph's font size, text colour, and font family in case of the backgroud image.
        styledParagraph.style.fontSize = "20px";
        styledParagraph.style.color = "cyan";
        styledParagraph.style.fontFamily = "Georgia, serif";

    });
}


// ==========================================
// 2. RANDOM BACKGROUND IMAGE ON PAGE LOAD
// ==========================================

// Check whether the current page is the Portfolio page.
if (document.body.id === "portfolioPage") {

    // Store the available background image paths in an array.
    const randomImages = [
        "images2/2nd Best meh face.png",
        "images2/Impure Mouse.png",
        "images2/...finally.png",
        "images2/Stand still on my side.png",
        "images2/the.png",
        "images2/yeah.png",
        "images2/vlcsnap-2026-08-07-14h10m43s669.png",
        "images2/vlcsnap-2026-11-21-20h01m53s450.png",
        "images2/vlcsnap-2026-11-27-14h46m47s405.png",
        "images2/Rare Screen (cool).png",
        "images2/3-CPNM walks in.png",
        "images2/Agree.png"

    ];

    // Generate a random index based on the number of available images.
    const randomIndex = Math.floor(Math.random() * randomImages.length);

    // Apply the randomly selected image to the page background.
    document.body.style.backgroundImage =
        `url("${randomImages[randomIndex]}")`;

    // Adjust the background so it covers the page without repeating.
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
}


// ==========================================
// 3. BACKGROUND IMAGE SLIDESHOW
// ==========================================

// Check whether the current page is the Home page.
if (document.body.id === "homePage") {

    // Store the images that will be displayed in the slideshow.
    const slides = [
        "images/lmao.avif",
        "images/Yeah, me too.png",
        "images/me.jpg"
    ];

    // Keep track of which image is currently being displayed.
    let currentSlide = 0;

    // Function to display a slideshow image using its array index.
    function showSlide(index) {

        // Use the modulo operator to loop back to the beginning or end.
        currentSlide = (index + slides.length) % slides.length;

        // Change the page's background to the selected slideshow image.
        document.body.style.backgroundImage =
            `url("${slides[currentSlide]}")`;

        // Format the background image to fit the browser window.
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundAttachment = "fixed";
    }

    // Find the Previous and Next buttons in the HTML document.
    const nextButton = document.getElementById("nextButton");
    const previousButton = document.getElementById("previousButton");

    // Display the first slideshow image when the page loads.
    showSlide(0);

    // Only activate the slideshow controls if both buttons exist.
    if (nextButton && previousButton) {

        // Move forward by one image when the Next button is clicked.
        nextButton.addEventListener("click", function () {
            showSlide(currentSlide + 1);
        });

        // Move backward by one image when the Previous button is clicked.
        previousButton.addEventListener("click", function () {
            showSlide(currentSlide - 1);
        });

        // Automatically advance to the next image every five seconds.
        setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }
}


// ==========================================
// 4. HIGHLIGHT BOLD TEXT ON HOVER
// ==========================================

// Find all elements that have the highlightBold class.
const boldTexts = document.querySelectorAll(".highlightBold");

// Use forEach to apply the same event handling to every matching element.
boldTexts.forEach(function (boldText) {

    // Change the text and background colours when the mouse enters.
    boldText.addEventListener("mouseenter", function () {
        boldText.style.color = "yellow";
        boldText.style.backgroundColor = "black";
    });

    // Restore the original styling when the mouse leaves.
    boldText.addEventListener("mouseleave", function () {
        boldText.style.color = "";
        boldText.style.backgroundColor = "";
    });

});


// ==========================================
// 5. GET LINK ATTRIBUTES
// ==========================================

// Find the button responsible for displaying hyperlink information.
const linkButton = document.getElementById("linkButton");

// Only add the click event if the button exists on the current page.
if (linkButton) {

    linkButton.addEventListener("click", function () {

        // Retrieve the hyperlink and the paragraph used to display its details.
        const selectedLink = document.getElementById("informationLink");
        const linkOutput = document.getElementById("linkOutput");

        // Check that both HTML elements are available.
        if (selectedLink && linkOutput) {

            // Retrieve and display the link's URL, target, and visible text.
            linkOutput.textContent =
                "Link URL: " + selectedLink.href +
                " | Target: " + (selectedLink.target || "Not specified") +
                " | Text: " + selectedLink.textContent;
        }
    });
}
