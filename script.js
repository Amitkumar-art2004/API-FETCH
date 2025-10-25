let searchBtn = document.querySelector(".search");
let userNameInp = document.querySelector(".userNameInp");
let card = document.querySelector(".card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then(raw => {
    if (!raw.ok) throw new Error("User not found...");
    return raw.json();
  });
}

function getRepos(username) {
  return fetch(`https://api.github.com/users/${username}/repos`).then(raw => {
    if (!raw.ok) throw new Error("Failed to fetch repos...");
    return raw.json();
  });
}

function DecorateProfileData(detail){
        // console.log(detail);
        let data = `<div class="flex items-center gap-6">
      <div class="w-24 h-24 rounded-full bg-neutral-800 overflow-hidden">
        <img src="${detail.avatar_url}" alt="User Avatar" class="w-full h-full object-cover">
      </div>
      <div>
        <h2 class="text-2xl font-semibold text-white">${detail.login}</h2>
        <p class="text-gray-400">@${detail.name}</p>
        <a href="#" class="text-blue-400 hover:underline text-sm">${detail.url}</a>
      </div>
    </div>

    <div class="mt-8 grid grid-cols-3 gap-4 text-center">
      <div class="p-4 bg-neutral-800 rounded-xl border border-neutral-700">
        <p class="text-2xl font-bold text-white">${detail.public_repos}</p>
        <p class="text-gray-400 text-sm">Repositories</p>
      </div>
      <div class="p-4 bg-neutral-800 rounded-xl border border-neutral-700">
        <p class="text-2xl font-bold text-white">${detail.followers}</p>
        <p class="text-gray-400 text-sm">Followers</p>
      </div>
      <div class="p-4 bg-neutral-800 rounded-xl border border-neutral-700">
        <p class="text-2xl font-bold text-white">${detail.following}</p>
        <p class="text-gray-400 text-sm">Following</p>
      </div>
    </div>

    <div class="mt-8 text-gray-400 leading-relaxed">
      <p>
        Open source collaboration platform for millions of developers. Build, share, and innovate on GitHub.
      </p>
    </div>`
    card.innerHTML= data;
}

searchBtn.addEventListener("click" , function(){
    username = userNameInp.value.trim();
    if(username.length>0){
    getProfileData(username).then(data =>{
        DecorateProfileData(data);
    })
    }
    else{
        alert();
    }
})

getProfileData();
