const menu = document.querySelector(".hamburger")
const links = document.querySelector(".links")
const closeMenu = document.querySelector(".close")
const modalBtn = document.querySelectorAll('.modal-btn')
const linkItems = document.querySelectorAll('#link')

const modal = document.getElementById('modalOverlay');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');
const projectDetailsContainer = document.querySelector('.project-details')

const imageSlide = document.querySelector(".slide")
const image = document.querySelector('.slide-img')



  window.addEventListener('load', function() {
    document.getElementById('loading-overlay').classList.add('hidden');
  });


linkItems.forEach((item)=>{
    item.addEventListener('click',()=>{
        links.classList.remove("showlinks")
    })
})


menu.addEventListener("click",(e)=>{
links.classList.toggle("showlinks")
})
closeMenu.addEventListener("click",()=>{
    links.classList.toggle("showlinks")
})



const projects =[
    {
        id:'varsitysteps',
        title:'VarsitySteps',
        description:'VarsitySteps is a tutoring marketplace developed for Zimbabwean students and tutors. The idea was to make a localized web app that understood and catered for the local complexities, with focus on rates that reflect the economy (international tutor rates are too expensive for the average Zimbabwean) and tutor discovery based on user preferences. There are several factor that prevented its success, but the biggest would be tech and saas adoption in Zimbabwe, It takes a lot of time and marketing spend to build awareness and to establish a consumer product in a country with low adoption rates, all of which I did not have.',
        features:['Tutor Listing: A list of tutors available to offer their services',
            'Video calling & Messaging: In-built video calling ad messaging for ono-on-one or group online sessions',
            'Dashboard: Comprehensive tutor and student dashboards to show connection requests, notifications and profile information, student, class or file management',
            'File sharing: File sharing capabilities that work both ways, to send or recieve assignments, homework or any relevant study material.',],
        images:['./images/varsitysteps/main.png',
            './images/varsitysteps/dashboard.png',
            "./images/varsitysteps/elearning.png",
            './images/varsitysteps/tutorprofile.png',
            './images/varsitysteps/tutors.png'

        ],
        stack:['Nextjs','Nodejs','PostgreSQL','AWS','Github','Websockets']
    },
    {
        id:'clutchi',
        title:'Clutchi',
        description:'This a landing page for Clutchi, a management saas for driving schools. Clutchi give driving school owners and managers an all-in-one system for managing every aspect of their business, including fleet management, staff management and student management.',
        features:
        ['SaaS details: The landing page offers information about Clutchi, including features and pricing plans'
        ],
        images:['./images/clutchi/main.png',
        ],
        stack:['HTML','CSS','Javascript']
    },    
    {
        id:'onsport',
        title:'OnSport Magazine',
        description:'A sports news website with all the latest local and international sports news run by independent journalists. Built using wordpress for easier content management. I run maintenance in case any issues arise, but website runs with minimal technical oversight.',
        features:
        ['CMS: Wordpress makes it very easier for the journalists to write, manage and publish stories without the need for technical expertise'
        ],
        images:['./images/onsport/onsport.png',
        ],
        stack:['CMS','WordPress']
    },
    {
        id:'virtual',
        title:'Virtual Campus',
        description:'Virtual Campus is a college or school webapp that allows visitiors to vitually expolore the campus via interactive 360 images on key campus points, accessed via the map and navigate around the campus just like in Google Street View. I filled all key data points with coordinates using a JSON file. This can be applied to any institution, the work is in captauting images, noting down coordinates of key points and updating the JSON file. It is a great addition to college websites and can give prospective students a clear image of the campus they want to enroll in.',
        features:
        ['Campus Map: A map of the campus using Google Maps Api with key points of interest highlighed.',
        '360 Images: Each point of interest has a 360 image to allow for a detailed view of the campus, user can navigate from point to point, just in Google Street view',
        'Points of Interest: Each point of interest has an infomation box to give a more detailed description about it, such as the administration block, different departments, the library etc.',
        'Campus Calendar: A simple calendar showing upcoming campus events including important deadlines'
        ],
        images:['./images/virtualcampus/main.png',
            './images/virtualcampus/map.png',
            './images/virtualcampus/main_info.png',
            './images/virtualcampus/view.png',
            './images/virtualcampus/view_info.png',
            './images/virtualcampus/calendar.png',
        ],
        stack:['Nextjs','PostgreSQL','Google Maps Api']
    },
    {
        id:'stonehouse',
        title:'The Stone House',
        description:'This is an ecommerce online clothing shop built using Shopify',
        features:
        ['Online purchases: Customers can shop apparel from anywhere in the world'],
        images:['./images/stonehouse/stonehouse.png'
        ],
        stack:['Nextjs','PostgreSQL','Google Maps Api']
    }
]








const slider = document.getElementById('sliderWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('counter');
const dotsContainer = document.getElementById('dotsContainer');

modalBtn.forEach((btn)=>{
    btn.addEventListener('click',(e)=>{
        const projectId = btn.parentElement.parentElement.parentElement.id
        console.log(btn.parentElement.parentElement.parentElement.id);
        modal.classList.add('active');


     
        const selectedProject = projects.filter((project)=>project.id == projectId)

        const projectHTML = selectedProject.map((project)=>{
            return `<div class="title">${project.title}</div>
            <div class="description">${project.description}</div>
            <h4>Features</h4>
                <ul class="features">
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            <h4>Tech-stack used</h4>
            <ul class="stack">
            ${project.stack.map(st=>`<li>${st}</li>`).join('')}
            </ul>

`
        });
        
        projectDetailsContainer.innerHTML = projectHTML
        selectedProject.forEach((proj)=>{
            image.src = [proj.images[0]]
    let i =0;
    nextBtn.addEventListener('click',()=>{

        
        i++
        image.src = [proj.images[i]]
        if(i>=proj.images.length){
            i=0
            image.src = [proj.images[0]]
        }
 })

    prevBtn.addEventListener('click',()=>{
        i--
        image.src = [proj.images[i]]
        if(i<0){
            
            i=proj.images.length-1
            console.log('less than 0',i);
            image.src = [proj.images[i]]
        }
    })
});


    })

    
})




closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});



// let currentSlide = 0;
// const slides = document.querySelectorAll('.slide');
// const totalSlides = slides.length;

// // Create dots
// for (let i = 0; i < totalSlides; i++) {
//     const dot = document.createElement('div');
//     dot.classList.add('dot');
//     if (i === 0) dot.classList.add('active');
//     dot.addEventListener('click', () => goToSlide(i));
//     dotsContainer.appendChild(dot);
// }

// const dots = document.querySelectorAll('.dot');

// function updateSlider() {
//     slider.style.transform = `translateX(-${currentSlide * 100}%)`;
//     counter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    
//     dots.forEach((dot, i) => {
//         dot.classList.toggle('active', i === currentSlide);
//     });
// }

// function nextSlide() {
//     currentSlide = (currentSlide + 1) % totalSlides;
//     updateSlider();
// }

// function prevSlide() {
//     currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
//     updateSlider();
// }

// function goToSlide(n) {
//     currentSlide = n;
//     updateSlider();
// }




modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// prevBtn.addEventListener('click', prevSlide);
// nextBtn.addEventListener('click', nextSlide);

// // Keyboard navigation
// document.addEventListener('keydown', (e) => {
//     if (!modal.classList.contains('active')) return;
    
//     if (e.key === 'ArrowLeft') prevSlide();
//     if (e.key === 'ArrowRight') nextSlide();
//     if (e.key === 'Escape') modal.classList.remove('active');
// })