// alert("Hello from JS!");
var user=[
    {
        "name" : "John Doe",
        "Gender" : "Male",
        "image" : "john.png"
    },
    {
        "name" : "Jane Doe",
        "Gender" : "Female",
        "image" : "jane.png"
    }
]

var curId = 0;

function toggleUser(){
    curId = 1 - curId;
    
    var userName = document.getElementById("name");
    var userGender = document.getElementById("gender");
    var userImage = document.getElementById("image");
    
    userName.innerHTML = user[curId].name;
    userGender.innerHTML = user[curId].Gender;
    userImage.src = user[curId].image;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userName = document.getElementById("name");
            var userGender = document.getElementById("gender");
            var userImage = document.getElementById("image");

            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(error){
            console.log("Error occurred:", error);
        });
}