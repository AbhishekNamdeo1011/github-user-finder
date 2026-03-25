let searchBtn= document.querySelector(".Search")
let username = document.querySelector(".types")
let card = document.querySelector(".card")
function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then(raw =>{
        if(!raw.ok){
            throw new Error("user not found")
        }
        return raw.json();
    })
}


function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then(raw =>{
        if(!raw.ok){
            throw new Error("Failed to fetch repos....")
        }
return raw.json();
    })
}

function cards(details){
    
    
   let data =  `
        <div class="image">
            <img src="${details.avatar_url}"alt="hw">
        </div>
      <div class="text">
        <h2>${details.name}</h2>
        <p class="one">@${details.login}</p>
        <p class="one">${details.bio?details.bio:"" }</p>
        <p class="first"><span>Public Repos : ${details.public_repos} </span> <span>Followers:${details.followers} </span>
        <span>Location: ${details.location}</span></p>
        
        <p class="second"><span>company:${details.company?details.company:"N/A"} </span> <span>blog:${details.blog} </span></p>
        
      </div>
    </div>
`
card.innerHTML = data
card.classList.remove("card--empty")
}

searchBtn.addEventListener("click",function(){
    let usernameinp=username.value.trim();
    if(usernameinp.length>0){
        getProfileData(usernameinp).then((data)=>{
            cards(data)
            
        })
    }
    else{
        alert("Enter Something")
    }
    
})