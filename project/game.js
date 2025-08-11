const demoElement = document.getElementById("demo");
const cars = [
    { img: "./images/רכב אדום.png", id: 1 },
    { img: "./images/רכב ורוד פוקסיה.png", id: 2 },
    { img: "./images/רכב ורוד.png", id: 3 },
    { img: "./images/רכב חום.png", id: 4 },
    { img: "./images/רכב טורקיז.png", id: 5 },
    { img: "./images/רכב ירוק.png", id: 6 },
    { img: "./images/רכב כחול.png", id: 7 },
    { img: "./images/רכב כתום.png", id: 8 },
    { img: "./images/רכב לבן.png", id: 9 },
    { img: "./images/רכב סגול.png", id: 10 },
    { img: "./images/רכב צהוב.png", id: 11 },
    { img: "./images/רכב תכלת.png", id: 12 },
    { img: "./images/משאית ירוקה.png", id: 13 },
    { img: "./images/משאית כחולה.png", id: 14 },
    { img: "./images/משאית כתומה.png", id: 15 },
    { img: "./images/משאית שחורה.png", id: 16 }
];

const level1Mat = [
    [5, 5, 0, 15, 0, 12],
    [16, 0, 0, 15, 14, 12],
    [16, 1, 1, 15, 14, 4],
    [16, 13, 13, 13, 14, 4],
    [3, 0, 0, 0, 10, 10],
    [3, 0, 0, 0, 2, 2]
];

const level2Mat = [
    [15, 5, 5, 16, 0, 0],
    [15, 0, 0, 16, 0, 0],
    [15, 1, 1, 16, 0, 0],
    [0, 0, 2, 14, 14, 14],
    [0, 0, 2, 0, 0, 10],
    [0, 0, 13, 13, 13, 10]
];

const level3Mat = [
    [0, 0, 6, 15, 15, 15],
    [2, 0, 6, 16, 12, 12],
    [2, 1, 1, 16, 0, 0],
    [0, 3, 0, 16, 11, 11],
    [9, 3, 5, 5, 0, 10],
    [9, 14, 14, 14, 0, 10]
];

let timeCountS = 1;

const game = () => {
    let carId = 0;
    let squareId;

    const StartTimer = () => {
        let intervalId;
        timeCountS = 1;
        let timeCountM = 1;
        let demoElement = document.getElementById("demo");
    
        intervalId = setInterval(setTime, 1000);
    
        function setTime() {
            timeCountS--;
            if(timeCountS == -1)
            {
                timeCountM--;
                timeCountS = 59;
            }
            if(timeCountS == 0 && timeCountM == 0)
            {
                const img = new Image();
                img.src = "./images/gameOver.gif";
                img.style.position = "absolute";
                img.style.top = "200px";
                img.style.left = "520px";
                document.body.appendChild(img);
                const myTimeout = setTimeout(waitSomeSeconds, 1000);
            }
            demoElement.innerHTML = timeCountM.toString().padStart(2, '0') + ":" + timeCountS.toString().padStart(2, '0');
        };
    };

    const board = document.getElementById("board");
    const makeBoard = (mat) => { 
        for (let i = 0; i < 6; i++) 
        {
            for (let j = 0; j < 6; j++) 
            {
                if (mat[i][j] != 0) 
                {
                    if (mat[i][j] >= 1 && mat[i][j] <= 12) 
                    {
                        if (i != 5) 
                        {
                            if (mat[i + 1][j] == mat[i][j]) 
                            {
                                const car = cars[mat[i][j] - 1];
                                const imgElement = document.createElement("img");
                                imgElement.src = car.img;
                                imgElement.id = car.id;
                                imgElement.classList.add('car');
                                imgElement.style.top = `${62 + 90 * i}px`;
                                imgElement.style.left = `${47 + 90 * j}px`;
                                document.getElementById("board").appendChild(imgElement);
                                imgElement.addEventListener('click', clickOnCar);
                            }
                        }
                        if (j != 5) 
                        {
                            if (mat[i][j + 1] == mat[i][j]) 
                            {
                                const car = cars[mat[i][j] - 1];
                                const imgElement = document.createElement("img");
                                imgElement.src = car.img;
                                imgElement.id = car.id;
                                imgElement.style.transform = 'rotate(90deg)';
                                imgElement.classList.add('car');
                                imgElement.style.top = `${18 + 90 * i}px`;
                                imgElement.style.left = `${90 + 90 * j}px`;
                                document.getElementById("board").appendChild(imgElement);
                                imgElement.addEventListener('click', clickOnCar);
                            }
                        }
                    }
                    if (mat[i][j] >= 13 && mat[i][j] <= 16) 
                    {
                        if (i != 4 && i != 5) 
                        {
                            if (mat[i + 2][j] == mat[i][j]) 
                            {
                                const car = cars[mat[i][j] - 1];
                                const imgElement = document.createElement("img");
                                imgElement.src = car.img;
                                imgElement.id = car.id;
                                imgElement.classList.add('car');
                                imgElement.style.top = `${62 + 90 * i}px`;
                                imgElement.style.left = `${47 + 90 * j}px`;
                                document.getElementById("board").appendChild(imgElement);
                                imgElement.addEventListener('click', clickOnCar);
                            }

                        }
                        if (j != 4 && j != 5) 
                        {
                            if (mat[i][j + 2] == mat[i][j]) 
                            {
                                const car = cars[mat[i][j] - 1];
                                const imgElement = document.createElement("img");
                                imgElement.src = car.img;
                                imgElement.id = car.id;
                                imgElement.style.transform = 'rotate(90deg)';
                                imgElement.classList.add('car');
                                imgElement.style.top = `${-28 + 90 * i}px`;
                                imgElement.style.left = `${135 + 90 * j}px`;
                                document.getElementById("board").appendChild(imgElement);
                                imgElement.addEventListener('click', clickOnCar);
                            }
                        }
                    }
                }
            }
        }
    };

    const removeCars = () => {
        const remove = board.querySelectorAll(".car");
        for(let i=0; i<remove.length; i++)
        {
            remove[i].remove();
        }
    };

    function waitSomeSeconds() {
        window.location.href='./win-page.html';
    };

    const checkIfCanMove = (event) => {
        if (carId != 0) 
        {
            squareId = JSON.parse(event.target.id);
            let square = Math.floor((squareId - 1) / 6);
            for (let i = 0; i < 6; i++) 
            {
                for (let j = 0; j < 6; j++) 
                {
                    if (mat[i][j] == carId) 
                    {
                        if (carId >= 1 && carId <= 12)//מכונית
                        {
                            if (i != 5) 
                            {
                                if (mat[i + 1][j] == carId)//עומד
                                {
                                    if (j == ((squareId - 1) % 6)) 
                                    {
                                        if (i > square) 
                                        {
                                            let counter = 0;
                                            for (let k = i; k > square; k--) 
                                            {   
                                                if (mat[k][j] == 0 || mat[k][j] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == i - square) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i + 1][j] = 0;
                                                mat[square][j] = carId;
                                                mat[square + 1][j] = carId;  
                                                removeCars();                                             
                                                makeBoard(mat);
                                            }
                                        }
                                        else 
                                        {
                                            let counter = 0;
                                            for (let k = i; k < square; k++) 
                                            {
                                                if (mat[k][j] == 0 || mat[k][j] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == square - i) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i + 1][j] = 0;
                                                mat[square - 1][j] = carId;
                                                mat[square][j] = carId; 
                                                removeCars();                                         
                                                makeBoard(mat);
                                            }
                                        }
                                    }
                                }
                            }
                            if (j != 5) 
                            {
                                if (mat[i][j + 1] == carId)//שוכב
                                {
                                    if (i == square) 
                                    {
                                        if (j > ((squareId - 1) % 6)) 
                                        {
                                            let counter = 0;
                                            for (let k = j; k > ((squareId - 1) % 6); k--) 
                                            {
                                                if (mat[i][k] == 0 || mat[i][k] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == j - ((squareId - 1) % 6)) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i][j + 1] = 0;
                                                mat[i][((squareId - 1) % 6)] = carId;
                                                mat[i][((squareId - 1) % 6) + 1] = carId;  
                                                removeCars();                                            
                                                makeBoard(mat);
                                            }
                                        }
                                        else 
                                        {
                                            let counter = 0;
                                            for (let k = j; k < ((squareId - 1) % 6); k++) 
                                            {
                                                if (mat[i][k] == 0 || mat[i][k] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == ((squareId - 1) % 6) - j) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i][j + 1] = 0;
                                                mat[i][((squareId - 1) % 6) - 1] = carId;
                                                mat[i][((squareId - 1) % 6)] = carId;
                                                removeCars();
                                                makeBoard(mat);
                                                if(mat[2][5]==1)
                                                {
                                                    const img = new Image();
                                                    img.src = "./images/wow.gif";
                                                    img.style.position = "absolute";
                                                    img.style.top = "30px";
                                                    img.style.left = "500px";
                                                    document.body.appendChild(img);
                                                    let timeGame = 60 - timeCountS;
                                                    let user = JSON.parse(localStorage.getItem("currentUser"));
                                                    if(user.points == null)
                                                    {
                                                        user.points = timeGame;
                                                    }
                                                    else
                                                    {
                                                        user.points = Math.min(timeGame, user.points);
                                                    }
                                                    localStorage.setItem("currentUser", JSON.stringify(user));
                                                    let userDataArray = JSON.parse(localStorage.getItem("userDataArray"));
                                                    for(let i=0; i<userDataArray.length; i++)
                                                    {
                                                        if(userDataArray[i].email == user.email)
                                                        {
                                                            userDataArray[i].points = user.points;
                                                        }
                                                    }
                                                    const myTimeout = setTimeout(waitSomeSeconds, 2000);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        if (carId >= 13 && carId <= 16)//משאית
                        {
                            if (i != 4 && i != 5) 
                            {
                                if (mat[i + 2][j] == carId)//עומד
                                {
                                    if (j == ((squareId - 1) % 6)) 
                                    {
                                        if (i > square) 
                                        {
                                            let counter = 0;
                                            for (let k = i; k > square; k--) 
                                            {
                                                if (mat[k][j] == 0 || mat[k][j] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == i - square) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i + 1][j] = 0;
                                                mat[i + 2][j] = 0;
                                                mat[square][j] = carId;
                                                mat[square + 1][j] = carId;
                                                mat[square + 2][j] = carId;  
                                                removeCars();                                             
                                                makeBoard(mat);
                                            }
                                        }
                                        else 
                                        {
                                            let counter = 0;
                                            for (let k = i; k < square; k++) 
                                            {
                                                if (mat[k][j] == 0 || mat[k][j] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == square - i) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i + 1][j] = 0;
                                                mat[i + 2][j] = 0;
                                                mat[square - 2][j] = carId;
                                                mat[square - 1][j] = carId;
                                                mat[square][j] = carId;
                                                removeCars();
                                                makeBoard(mat);
                                            }
                                        }
                                    }
                                }
                            }
                            if (j != 4 && j != 5) 
                            {
                                if (mat[i][j + 2] == carId)//שוכב
                                {
                                    if (i == square) 
                                    {
                                        if (j > ((squareId - 1) % 6)) 
                                        {
                                            let counter = 0;
                                            for (let k = j; k > ((squareId - 1) % 6); k--) 
                                            {
                                                if (mat[i][k] == 0 || mat[i][k] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter ==j - ((squareId - 1) % 6)) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i][j + 1] = 0;
                                                mat[i][j + 2] = 0;
                                                mat[i][((squareId - 1) % 6)] = carId;
                                                mat[i][((squareId - 1) % 6) + 1] = carId;
                                                mat[i][((squareId - 1) % 6) + 2] = carId;  
                                                removeCars();                                            
                                                makeBoard(mat);
                                            }
                                        }
                                        else 
                                        {
                                            let counter = 0;
                                            for (let k = j; k < ((squareId - 1) % 6); k++) 
                                            {
                                                if (mat[i][k] == 0 || mat[i][k] == carId) 
                                                {
                                                    counter++;
                                                }
                                                else { break; }
                                            }
                                            if (counter == ((squareId - 1) % 6) - j) 
                                            {
                                                mat[i][j] = 0;
                                                mat[i][j + 1] = 0;
                                                mat[i][j + 2] = 0;
                                                mat[i][((squareId - 1) % 6) - 2] = carId;
                                                mat[i][((squareId - 1) % 6) - 1] = carId;
                                                mat[i][((squareId - 1) % 6)] = carId; 
                                                removeCars();                                              
                                                makeBoard(mat);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            carId = 0;
        }
    };

    const makeSquare = (mat) => {
        let counter = 1;
        for (let i = 0; i < 6; i++) 
        {
            for (let j = 0; j < 6; j++) 
            {
                const squareElement = document.createElement("div");
                squareElement.id = counter;
                squareElement.classList.add("square");
                squareElement.style.top = `${68 + 90 * i}px`;
                squareElement.style.left = `${58 + 90 * j}px`;
                counter++;
                document.getElementById("board").appendChild(squareElement);
                squareElement.addEventListener('click', checkIfCanMove);
            }
        }
    };

    const clickOnCar = (event) => {
        console.log(event);
        carId = JSON.parse(event.target.id);
    };

    const getUrlParameter = (name) => {
        name = name.replace(/[\[\]]/g, '\\$&');
        var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(window.location.href);
        if (!results) return null;
        if (!results[2]) return '';
        return decodeURIComponent(results[2].replace(/\+/g, ' '));
    };

    const find_mat = () => {
        var level = getUrlParameter('level');
        if(level == 1)
        {
            mat = level1Mat;
        }
        else if(level == 2)
        {
            mat = level2Mat;
        }
        else
        {
            mat = level3Mat;
        }
        return mat;
    };
    
    var mat = find_mat();
    makeSquare(mat);

    makeBoard(mat);

    StartTimer();
};


function main() { 
    game();
}

main();