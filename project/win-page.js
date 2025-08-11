function main() {
    
    let user = JSON.parse(localStorage.getItem('currentUser'));//שולף משתמש נוכחי
    if(user.points == null){
        document.getElementById("record").innerText = "אין לך עדיין נצחונות :("
    }
    else
    {
          document.getElementById("record").innerText = `זמן משחק הקצר ביותר: ${user.points} שניות`;//מכניס לHTML את השיא של המשתמש הנוכחי
    }
  

}
main();