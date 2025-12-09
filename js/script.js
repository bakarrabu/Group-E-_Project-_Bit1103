document.addEventListener('DOMContentLoaded', function() {
    // Get references to the button and the target section

    // 1. Button element using its ID from index.html
    const viewNewsButton = document.getElementById('viewNewsBtn'); 

    // 2. Target section element using its ID from index.html
    const newsSection = document.getElementById('latest-news-target'); 

    // Check if both elements exist before trying to attach the click handler
    if (viewNewsButton && newsSection) {
        
        // Add a click event listener to the button
        viewNewsButton.addEventListener('click', function(event) {
            
            // Prevent the browser's default link/button action
            event.preventDefault(); 
            
            // Scroll the target section into view with a smooth animation
            newsSection.scrollIntoView({
                behavior: 'smooth' 
            });
        });
        
        console.log("Smooth scroll feature enabled.");
    } else {
        // This message helps you debug if you mistyped an ID in the HTML
        console.warn("Could not find required elements for smooth scroll (viewNewsBtn or latest-news-target).");
    }
});

 function openMatchTab(tabId, element) {
    // 1. Hide all tab content
    var i, tabcontent;
    tabcontent = document.getElementsByClassName("match-tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    
    // 2. Remove the "active" class from all buttons
    var tablinks = document.getElementsByClassName("tab-button");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    
    // 3. Show the current tab content
    document.getElementById(tabId).style.display = "block";
    
    // 4. Add the "active" class to the clicked button
    element.classList.add("active");
}

// Ensure the first tab is displayed and active when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Get the first button and content
    var initialButton = document.querySelector('.tab-button');
    var initialContent = document.querySelector('.match-tab-content');

    if (initialButton && initialContent) {
        // Hide all content first (in case CSS is slow)
        var tabcontent = document.getElementsByClassName("match-tab-content");
        for (var i = 0; i < tabcontent.length; i++) {
            tabcontent[i].style.display = "none";
        }
        
        // Then show the initial content and set the button active
        initialContent.style.display = "block";
        initialButton.classList.add('active');
    }
});