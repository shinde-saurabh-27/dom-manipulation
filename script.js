const users = [
  { name: "Aarav Sharma", image: "https://i.pravatar.cc/500?img=1", profession: "Software Engineer", description: "Builds scalable web platforms and backend systems." },
  { name: "Emma Wilson", image: "https://i.pravatar.cc/500?img=2", profession: "UI/UX Designer", description: "Designs intuitive interfaces and smooth user journeys." },
  { name: "Ethan Carter", image: "https://i.pravatar.cc/500?img=3", profession: "Photographer", description: "Captures lifestyle and portrait imagery." },
  { name: "Sofia Patel", image: "https://i.pravatar.cc/500?img=4", profession: "Data Scientist", description: "Transforms data into actionable insights." },
  { name: "Liam Johnson", image: "https://i.pravatar.cc/500?img=5", profession: "Product Manager", description: "Drives product strategy and roadmap execution." },

  { name: "Ava Martinez", image: "https://i.pravatar.cc/500?img=6", profession: "Marketing Specialist", description: "Creates performance-driven marketing campaigns." },
  { name: "Noah Kim", image: "https://i.pravatar.cc/500?img=7", profession: "Civil Engineer", description: "Designs sustainable building structures." },
  { name: "Isabella Rossi", image: "https://i.pravatar.cc/500?img=8", profession: "Chef", description: "Crafts fusion dishes with unique flavors." },
  { name: "Mason Turner", image: "https://i.pravatar.cc/500?img=9", profession: "Mechanical Engineer", description: "Develops high-efficiency mechanical systems." },
  { name: "Mia Fernandez", image: "https://i.pravatar.cc/500?img=10", profession: "Content Writer", description: "Writes engaging articles and online content." },

  { name: "Lucas Green", image: "https://i.pravatar.cc/500?img=11", profession: "Teacher", description: "Encourages student growth through creative teaching." },
  { name: "Chloe Adams", image: "https://i.pravatar.cc/500?img=12", profession: "Fashion Designer", description: "Designs modern and sustainable clothing." },
  { name: "James Baker", image: "https://i.pravatar.cc/500?img=13", profession: "Fitness Trainer", description: "Helps people achieve fitness goals safely." },
  { name: "Harper Singh", image: "https://i.pravatar.cc/500?img=14", profession: "Architect", description: "Designs functional and aesthetic structures." },
  { name: "Elijah Moore", image: "https://i.pravatar.cc/500?img=15", profession: "Cybersecurity Analyst", description: "Safeguards systems from cyber threats." },

  { name: "Grace Lee", image: "https://i.pravatar.cc/500?img=16", profession: "Nurse", description: "Provides compassionate patient care." },
  { name: "Benjamin Clark", image: "https://i.pravatar.cc/500?img=17", profession: "Entrepreneur", description: "Builds startups that solve real-world problems." },
  { name: "Aria Gomez", image: "https://i.pravatar.cc/500?img=18", profession: "Graphic Designer", description: "Creates bold visual identities." },
  { name: "Henry Walker", image: "https://i.pravatar.cc/500?img=19", profession: "Writer", description: "Specializes in storytelling and novels." },
  { name: "Ella Carter", image: "https://i.pravatar.cc/500?img=20", profession: "Interior Designer", description: "Designs modern and cozy interior spaces." },

  { name: "Jack Rivera", image: "https://i.pravatar.cc/500?img=21", profession: "Electrician", description: "Installs and maintains electrical systems." },
  { name: "Lily Brooks", image: "https://i.pravatar.cc/500?img=22", profession: "HR Manager", description: "Builds positive workplace culture." },
  { name: "Wyatt Murphy", image: "https://i.pravatar.cc/500?img=23", profession: "App Developer", description: "Creates fast and intuitive mobile apps." },
  { name: "Zoey Reed", image: "https://i.pravatar.cc/500?img=24", profession: "Biologist", description: "Studies life forms and ecosystems." },
  { name: "Daniel Hughes", image: "https://i.pravatar.cc/500?img=25", profession: "Chef", description: "Specializes in gourmet cuisine." },

  { name: "Hannah Cox", image: "https://i.pravatar.cc/500?img=26", profession: "Therapist", description: "Supports mental health and wellbeing." },
  { name: "Matthew Ward", image: "https://i.pravatar.cc/500?img=27", profession: "Technician", description: "Repairs and maintains industrial systems." },
  { name: "Scarlett Evans", image: "https://i.pravatar.cc/500?img=28", profession: "Video Editor", description: "Creates compelling video narratives." },
  { name: "Joseph Hall", image: "https://i.pravatar.cc/500?img=29", profession: "Accountant", description: "Manages financial records accurately." },
  { name: "Victoria Price", image: "https://i.pravatar.cc/500?img=30", profession: "Dentist", description: "Ensures healthy teeth and smiles." },

  { name: "Andrew Bell", image: "https://i.pravatar.cc/500?img=31", profession: "QA Engineer", description: "Ensures software quality with detailed testing." },
  { name: "Nora Bennett", image: "https://i.pravatar.cc/500?img=32", profession: "Researcher", description: "Explores innovative ideas and technologies." },
  { name: "Christopher Young", image: "https://i.pravatar.cc/500?img=33", profession: "Pilot", description: "Flies aircraft safely across long routes." },
  { name: "Zara Mitchell", image: "https://i.pravatar.cc/500?img=34", profession: "Makeup Artist", description: "Creates elegant and modern beauty looks." },
  { name: "Nathan Perez", image: "https://i.pravatar.cc/500?img=35", profession: "Carpenter", description: "Builds furniture and wooden structures." },

  { name: "Audrey Roberts", image: "https://i.pravatar.cc/500?img=36", profession: "Project Coordinator", description: "Keeps teams aligned and productive." },
  { name: "Christian Turner", image: "https://i.pravatar.cc/500?img=37", profession: "Barista", description: "Makes flavorful handcrafted beverages." },
  { name: "Penelope Scott", image: "https://i.pravatar.cc/500?img=38", profession: "Dancer", description: "Performs contemporary dance forms." },
  { name: "Owen Rivera", image: "https://i.pravatar.cc/500?img=39", profession: "Network Engineer", description: "Maintains secure, high-speed networks." },
  { name: "Hazel Morgan", image: "https://i.pravatar.cc/500?img=40", profession: "Veterinarian", description: "Cares for pets and wildlife." },

  { name: "Dylan Foster", image: "https://i.pravatar.cc/500?img=41", profession: "3D Artist", description: "Creates 3D models for games and media." },
  { name: "Ruby Hayes", image: "https://i.pravatar.cc/500?img=42", profession: "Social Media Manager", description: "Grows brands through social engagement." },
  { name: "Jonathan Perry", image: "https://i.pravatar.cc/500?img=43", profession: "Lawyer", description: "Handles civil and corporate cases." },
  { name: "Claire Russell", image: "https://i.pravatar.cc/500?img=44", profession: "Nail Artist", description: "Creates stunning nail designs." },
  { name: "Gabriel Stone", image: "https://i.pravatar.cc/500?img=45", profession: "Pastry Chef", description: "Makes artisanal desserts and pastries." },

  { name: "Layla Cooper", image: "https://i.pravatar.cc/500?img=46", profession: "Animator", description: "Brings stories to life through animation." },
  { name: "Isaac Ward", image: "https://i.pravatar.cc/500?img=47", profession: "Plumber", description: "Fixes and installs home plumbing systems." },
  { name: "Eleanor Barnes", image: "https://i.pravatar.cc/500?img=48", profession: "Event Planner", description: "Organizes smooth and memorable events." },
  { name: "Levi Brooks", image: "https://i.pravatar.cc/500?img=49", profession: "Chef", description: "Creates classic dishes with a modern twist." },
  { name: "Madison James", image: "https://i.pravatar.cc/500?img=50", profession: "Web Designer", description: "Designs responsive and visually appealing websites." }
];
let results = []

const main = document.querySelector("main");
const searchInput = document.querySelector("input")

function mainContent(){

    let sum = "";

    users.forEach(function(elem){
        sum += `<div class="card">
                <img src=${elem.image} alt="">
                <div class="name">${elem.name}</div>
                <div class="proffesion">${elem.profession}</div>
                <div class="description">${elem.description}</div>
            </div>`
    })

    main.innerHTML = sum;
}
mainContent();


function searchFunc(){
  let clutter = ""
  results.forEach((elem)=>{
    clutter += `<div class="card">
                <img src=${elem.image} alt="">
                <div class="name">${elem.name}</div>
                <div class="proffesion">${elem.profession}</div>
                <div class="description">${elem.description}</div>
              </div>`
  })
  main.innerHTML = clutter != "" ? clutter : `<img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZjB2cWhqODE4dzNyYjdhc3diYjc2MjB0MjlzcG40YTB2MTR2dG4xOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/eeQx6g2HtCYmQ3Ne7I/giphy.gif" alt="">`;
}

searchInput.addEventListener("input", (e)=>{
  results = users.filter((user)=>{
    return user.name.toLowerCase().startsWith(e.target.value.toLowerCase()) || user.profession.toLowerCase().startsWith(e.target.value.toLowerCase())
  })
  main.innerHTML = `<img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExd3U3bWhzMHQyMXNucTJvN3o5NWNxNDlpYnhnZ2twamp3b2hvNGtzdSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/WiIuC6fAOoXD2/giphy.gif" alt="">`
  setTimeout(() => {
    searchFunc();
  }, 1000);
})