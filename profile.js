const profileName = document.getElementById("profileName");
const updateNameBtn = document.getElementById("updateNameBtn");

updateNameBtn.addEventListener("click", function(){
  const newName = prompt("Enter new name: ");
  if(newName){
    profileName.textContent = newName;
  }
});

const profileRole = document.getElementById("profileRole");
const updateRoleBtn = document.getElementById("updateRoleBtn");

updateRoleBtn.addEventListener("click", function(){
  const newRole = prompt("Enter new role: ");
  if(newRole){
    profileRole.textContent = newRole;
  }
});

const profileCard = document.getElementById("profileCard");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");

toggleStatusBtn.addEventListener("click", function(){
  profileCard.classList.toggle("active-status");
});

const profileImage = document.getElementById("profileImage");
const changeImageBtn = document.getElementById("changeImageBtn");

changeImageBtn.addEventListener("click", function(){
  const newImageURL = prompt("Enter new imageUrl: ");
  if(newImageURL){
    profileImage.src = newImageURL;
  }
});

// extra
const profileBio = document.getElementById("profileBio");
const updateProfileBioBtn = document.getElementById("updateProfileBioBtn");

updateProfileBioBtn.addEventListener("click", function(){
  const newProfileBio = prompt("Enter new Profile Bio: ");
  if(newProfileBio){
    profileBio.textContent = newProfileBio;
  }
});