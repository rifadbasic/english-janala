// login nad logout status
function loginStatus() {
  let user = localStorage.getItem("username");
  let pass = localStorage.getItem("password");

            if (user && pass === "123456") {
              // User is logged in
              document.getElementById("input-field").style.display = "none";
              document.getElementById("login-btn").style.display = "none";
              document.getElementById("hero").style.display = "none";
              document.getElementById("navbar").style.display = "block";
              document.getElementById("visit-btn").style.display = "block";
              document.getElementById("main").style.display = "block";
              

              Swal.fire({
                title: "অভিনন্দন " + user,
                icon: "success",
                text:"চলুন আজ নতুন কিছু শেখা যাক",
                draggable: true,
                showCloseButton: true
              });
 
            } else {
              
                // User is not logged in
                document.getElementById("input-field").style.display = "block";
                document.getElementById("login-btn").style.display = "block";
                document.getElementById("navbar").style.display = "none";
                document.getElementById("visit-btn").style.display = " none";
                document.getElementById("main").style.display = "none";
            }
            
}

// login
const login = () => {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if(username === "" && password === "") {
    Swal.fire({
      title: "Error!",
      text: "Username and Password cannot be empty!",
      icon: "error",
      confirmButtonText: "Try Again"
  });

      
  }else {
    if (username) {
        localStorage.setItem("username", username);
        
        if (password === "123456") {
          localStorage.setItem("password", password);
          
  
        }else {
          alert("Invalid password");
        }
      } else {
        alert("Invalid username");
      }
      loginStatus();
    
  }
}

// logout
function logout() {
  localStorage.removeItem("username",'');
  localStorage.removeItem("password",'');
  
  location.reload();
}

loginStatus();



// remove active
const removeActive = () => {
  const active = document.getElementsByClassName('active');
  for (let i = 0; i < active.length; i++) {
    active[i].classList.remove('active');
  }
}


// loader

const showLoader = () => {
  document.getElementById('loader').classList.remove('hidden');
  document.getElementById('lesson-word-container').classList.add('hidden');
}

// loader remove
const hideLoader = () => {
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('lesson-word-container').classList.remove('hidden');
}




// get data from api

// get levels data

const getLessons = async () => {
  const response = await fetch("https://openapi.programming-hero.com/api/levels/all");
  const data = await response.json();
  showLessons(data.data);
}

const showLessons = (level) => {
    level.forEach(element => {
      
      const lessonContainer = document.getElementById('lessons-container');

      const div = document.createElement('div');
      div.innerHTML = `
        <button id="btn-${element.level_no}" onclick="lodeLessons('${element.level_no}')" class="btn text-xs border-[#422AD5] text-[#422AD5]"><i class="fa-solid fa-book-open"></i> Lessons-${element.level_no}</button>
      `
      lessonContainer.appendChild(div);
    });
      
    
}


// lode lessons

const lodeLessons = async (id) => {

  showLoader();
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  const response = await fetch(url);
  
  const data = await response.json();
  removeActive();
  const btnClick = document.getElementById(`btn-${id}`);
    btnClick.classList.add('active');
  displayLessons(data.data);
}



// word speech

const playWord = (word) => {
  pronounceWord(word);
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-EN'; // English
  window.speechSynthesis.speak(utterance);
}


// word details

const wordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const response = await fetch(url);
  const data = await response.json();
  showDetails(data.data);
}

// show word details
const showDetails = (word) => {

  
  document.getElementById('word_details').showModal();
  const wordDetailsContainer = document.getElementById('word-details-container');
  
  // const wordSynonym = document.getElementById('synonym-3');
  wordDetailsContainer.innerHTML = `
    <div class="card bg-white text-neutral-content border-2 border-sky-100">
      <div class="card-body items-start text-black text-left">

        <h2 class="card-title">${word.word}(<i onclick="playWord('${word.word}')" class="fa-solid fa-microphone-lines"></i>: ${word.word})</h2>
        
        <p class=" inter-font text-sm font-bold">Meaning</p>

          <p class="hind-siliguri-font font-normal">
          ${word.meaning  == null ? `<span class="text-red-500">অর্থ পাওয়া যায়নি</span>` : `"${word.meaning}"`}  
        </p>

        <p class=" inter-font text-sm font-bold">Example</p>
        <p>${word.sentence}</p>

        <p class=" inter-font text-sm font-bold">সমার্থক শব্দ গুলো</p>

        <div class="flex  flex-wrap gap-3 hind-siliguri-font">

        <div>${word.synonyms[0] == undefined ? "" : `<a class="btn">${word.synonyms[0]}</a>`}
        </div>
        <div>${word.synonyms[1] == undefined ? "" : `<a class="btn">${word.synonyms[1]}</a>`}
        </div>
        <div>${word.synonyms[2] == undefined ? "" : `<a class="btn">${word.synonyms[2]}</a>`}
        </div>
        
        </div>

      </div>
    </div>
  `;

    

}



// display lessons word
const displayLessons = (lessons) => {

  
  const lessonContainer = document.getElementById('lesson-word-container');
  lessonContainer.innerHTML = '';


  // empty data
  if (lessons.length === 0) {
    lessonContainer.innerHTML = `
    <div class="flex flex-col mb-10 mx-auto col-span-full justify-center items-center text-center">
    <img class="w-[120px]" src="assets/alert-error.png" alt="">
    <p class="hind-siliguri-font text-sm">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <p class="hind-siliguri-font text-2xl font-medium mt-3">নেক্সট Lesson এ যান</p>
  </div>
    `
    // hide loader
    hideLoader();
    return;
  }



  lessons.forEach(element => {

    const div = document.createElement('div');
    div.innerHTML = `
    <div class="card bg-white text-neutral-content p-4">
  <div class="card-body items-center text-black text-center border-2 border-sky-100 rounded">

    <h2 class="inter-font text-xl card-title">${element.word}</h2>
    <p class=" inter-font text-sm font-medium">Meaning/Pronunciation</p>
    <p class="hind-siliguri-font font-normal">${element.meaning  == null ? `<span class="text-red-500">অর্থ পাওয়া যায়নি</span>` : `"${element.meaning}`}/ ${element.pronunciation == null ? `<span class="text-red-500">অর্থ পাওয়া যায়নি</span>` : `${element.pronunciation}"`}  </p>


    <div class="flex gap-20 justify-between">
      <button onclick="wordDetails('${element.id}')" class="btn">
        <i class="fa-solid fa-circle-info"></i>
      </button>
      <button class="btn p-0">
      <i id="word-btn" onclick="playWord('${element.word}')" class="p-4 fa-solid fa-volume-high"></i>
      </button>
    </div>
  </div>
</div>
    `;

    lessonContainer.appendChild(div);
  });

  // hide loader  
  hideLoader();
}


getLessons();