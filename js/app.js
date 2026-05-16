let inputFirstNumber = document.querySelector('#number1');
let inputSecondNumber = document.querySelector('#number2');
let operation = document.querySelector('#operation');
let button = document.querySelector('#calculate-btn');
let resultParagraph = document.querySelector('#result1');

button.addEventListener('click', function() {
    let firstNumber = Number(inputFirstNumber.value);
    let secondNumber = Number(inputSecondNumber.value);
    let operationValue = operation.value;
    let result = 0;
    switch (operationValue) {
        case '+':
            result = firstNumber + secondNumber;
            break;
        case '-':
            result = firstNumber - secondNumber;
            break;
        case '*':
            result = firstNumber * secondNumber;
            break;
        case '/':
            if (secondNumber === 0) {
                resultParagraph.textContent = 'Error: Division by zero';
                return;
            }
            result = firstNumber / secondNumber;
            break;
        default:
            resultParagraph.textContent = 'Error: Invalid operation';
            return;
    }
    resultParagraph.textContent = `Result: ${result.toFixed(2)}`;
});


let inputFirstNumber2 = document.querySelector('#number3');
let inputSecondNumber2 = document.querySelector('#number4');
let compareButton = document.querySelector('#compare-btn');
let compareResultParagraph = document.querySelector('#result2');
compareButton.addEventListener('click', function() {
    let firstNumber = Number(inputFirstNumber2.value);
    let secondNumber = Number(inputSecondNumber2.value);
    if (firstNumber > secondNumber) {
        compareResultParagraph.textContent = 'First number is bigger than second number';
    }
    else if (firstNumber < secondNumber) {
        compareResultParagraph.textContent = 'First number is less than second number';
    }
    else {
        compareResultParagraph.textContent = 'Both numbers are equal';
    }
});

let inputA = document.querySelector('#numberA');
let inputB = document.querySelector('#numberB');
let inputC = document.querySelector('#numberC');
let xButton = document.querySelector('#x-btn');
let xResultParagraph = document.querySelector('#result3');
xButton.addEventListener('click', function() {
    let a = Number(inputA.value);
    let b = Number(inputB.value);
    let c = Number(inputC.value);
    let discriminant = b * b - 4 * a * c;
    if (discriminant > 0) {
        let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        xResultParagraph.textContent = `x1: ${x1.toFixed(2)}, x2: ${x2.toFixed(2)}`;
    } else if (discriminant === 0) {
        let x = -b / (2 * a);
        xResultParagraph.textContent = `x: ${x.toFixed(2)}`;
    } else {
        xResultParagraph.textContent = 'No real roots';
    }
});

let trueNumber = Math.floor(Math.random() * 100) + 1;
let guessedInput = document.querySelector('#numberGuesser');
let guessButton = document.querySelector('#guess-btn');
let resultConsole = document.querySelector('#result4');
let nOfTries = 0;

let radio1 = document.querySelector('#radio1');
let radio2 = document.querySelector('#radio2');
let radio3 = document.querySelector('#radio3');
radio2.checked = true;

radio1.addEventListener('click', function() {
    radio2.checked = false;
    radio3.checked = false;
    trueNumber = Math.floor(Math.random() * 10) + 1;
    nOfTries = 0;
});
radio2.addEventListener('click', function() {
    radio1.checked = false;
    radio3.checked = false;
    trueNumber = Math.floor(Math.random() * 100) + 1;
    nOfTries = 0;
});
radio3.addEventListener('click', function() {
    radio1.checked = false;
    radio2.checked = false;
    trueNumber = Math.floor(Math.random() * 1000) + 1;
    nOfTries = 0;
});
guessButton.addEventListener('click', function() {
    let guestNumb = Number(guessedInput.value)
    nOfTries ++;
    if(guestNumb > trueNumber){
        resultConsole.textContent = "true numbrt is smaller";
    }
    else if (guestNumb < trueNumber){
        resultConsole.textContent = "true numbrt is bigger";
    }
    else{
        resultConsole.textContent = `you guessed you made ${nOfTries} tries`;
        if (radio1.checked) {
            if (nOfTries === 1) {
                localStorage.removeItem('record10', nOfTries);
            }
            else if (localStorage.getItem('record10') === null || nOfTries < localStorage.getItem('record10')) {
                localStorage.setItem('record10', nOfTries);
            }
                
            trueNumber = Math.floor(Math.random() * 10) + 1;
        }
        else if (radio2.checked) {
            if (nOfTries === 1) {
                localStorage.removeItem('record100', nOfTries);
            }
            else if (localStorage.getItem('record100') === null || nOfTries < localStorage.getItem('record100')) {
                localStorage.setItem('record100', nOfTries);
            }
            trueNumber = Math.floor(Math.random() * 100) + 1;
        }
        else if (radio3.checked) {
            if (nOfTries === 1) {
                localStorage.removeItem('record1000', nOfTries);
            }
            else if (localStorage.getItem('record1000') === null || nOfTries < localStorage.getItem('record1000')) {
                localStorage.setItem('record1000', nOfTries);
            }
            trueNumber = Math.floor(Math.random() * 1000) + 1;
        }
        nOfTries = 0;
        if (radio1.checked) {
            resultConsole.textContent += `\nCurrent record for 1-10: ${localStorage.getItem('record10')}`;
        }
        else if (radio2.checked) {
            resultConsole.textContent += `\nCurrent record for 1-100: ${localStorage.getItem('record100')}`;
        }
        else if (radio3.checked) {
            resultConsole.textContent += `\nCurrent record for 1-1000: ${localStorage.getItem('record1000')}`;
        }
    }
})


let connectBtn = document.querySelector('.header-btn');
let form = document.querySelector('.login-form');

connectBtn.addEventListener('click', function() {
    form.style.display = 'flex';
});

let radio4 = document.querySelector('#radio4');
let radio5 = document.querySelector('#radio5');
radio4.checked = true;

let choiseRsp = document.querySelector('#choise-rsp');

let spock = document.createElement('option');
spock.value = 'spock';
spock.textContent = 'spock';
let lizard = document.createElement('option');
lizard.value = 'lizard';
lizard.textContent = 'lizard';


let win = 0;
let lose = 0;
let nOfGames = 0;


let options = ['scissors', 'paper', 'rock'];
let someGineus = [0,1,2,0,1,2];
radio4.addEventListener('click', function() {
    radio5.checked = false;
    win = 0;
    lose = 0;
    choiseRsp.removeChild(spock);
    choiseRsp.removeChild(lizard);
    options = ['scissors', 'paper', 'rock'];
    someGineus = [0,1,2,0,1,2];
    nOfGames = 0;
});
radio5.addEventListener('click', function() {
    radio4.checked = false;
    win = 0;
    lose = 0;
    choiseRsp.appendChild(spock);
    choiseRsp.appendChild(lizard);
    options = ['scissors', 'paper', 'rock', 'lizard', 'spock'];
    someGineus = [0,1,2,3,4,0,1,2,3,4];
    nOfGames = 0;
});

let playBtn = document.querySelector('#rsp-btn');
let rspConsole = document.querySelector('#result5');
let choiceInput = document.querySelector('#choise-rsp');

playBtn.addEventListener('click', function() {
    let userChoice = choiceInput.value;
    let computerChoice = options[Math.floor(Math.random() * options.length)];
    let option1id = options.indexOf(userChoice);
    let option2id = options.indexOf(computerChoice);
    console.log(userChoice, computerChoice);
    console.log(option1id, option2id);
    console.log(typeof option1id, typeof option2id);
    console.log(someGineus);
    console.log(someGineus.at(option1id), someGineus.at(option2id - 1));
    if (option1id === option2id) {
        rspConsole.textContent = `It's a tie! Both chose ${userChoice}\n Wins: ${win}, Losses: ${lose}`;
    }
    else if (someGineus.at(option1id) === someGineus.at(option2id - 1) ||
            someGineus.at(option1id - 2) === someGineus.at(option2id)) {
        win++;
        rspConsole.textContent = `You win! ${userChoice} beats ${computerChoice}\n Wins: ${win}, Losses: ${lose}`;
    }
    else if (someGineus.at(option2id) === someGineus.at(option1id - 1) ||
            someGineus.at(option2id - 2) === someGineus.at(option1id)) {
        lose++;
        rspConsole.textContent = `You lose! ${computerChoice} beats ${userChoice}\n Wins: ${win}, Losses: ${lose}`;        
    }

    nOfGames++;
    console.log(nOfGames);
    if (nOfGames === 5) {
        if (radio4.checked) {
            if (lose === 0 && localStorage.getItem('defaultLose') === 0) {
                if (win > localStorage.getItem('defaultWin')) {
                    localStorage.setItem('defaultWin', win);
                    localStorage.setItem('defaultLose', lose);
                }
            }
            else if (lose === 0) {
                localStorage.setItem('defaultWin', win);
                localStorage.setItem('defaultLose', lose);
            }
            else if (localStorage.getItem('defaultLose') === 0) {
            }
            else if (localStorage.getItem('defaultWin') === null || win/lose > localStorage.getItem('defaultWin')/localStorage.getItem('defaultLose')) {
                localStorage.setItem('defaultWin', win);
                localStorage.setItem('defaultLose', lose);
            }
        }
        else if (radio5.checked) {
            if (lose === 0 && localStorage.getItem('proLose') === 0) {
                if (win > localStorage.getItem('proWin')) {
                    localStorage.setItem('proWin', win);
                    localStorage.setItem('proLose', lose);
                }
            }
            else if (lose === 0) {
                localStorage.setItem('proWin', win);
                localStorage.setItem('proLose', lose);
            }
            else if (localStorage.getItem('proLose') === 0) {
            }
            else if (localStorage.getItem('proWin') === null || win/lose > localStorage.getItem('proWin')/localStorage.getItem('proLose')) {
                localStorage.setItem('proWin', win);
                localStorage.setItem('proLose', lose);
            }
        }
        win = 0;
        lose = 0;
        nOfGames = 0;
    }

});

// localStorage.setItem('name', 'John');

// const storedName = localStorage.getItem('name');

// console.log(storedName); // Output: John

// localStorage.removeItem('name');

// const user = {
//     name: 'Alice',
//     age: 30
// };
// localStorage.setItem('user', JSON.stringify(user));
// const storedUser = JSON.parse(localStorage.getItem('user'));
// console.log(storedUser);
// localStorage.removeItem('user');
class ball {
    constructor(canvas, game, x, y, v_x = 0, v_y = 0,radius = 15, colour = 'red',number = 0){
        this.canvas = canvas;
        this.game = game;
        this.x = x;
        this.y = y;
        this.v_x = v_x;
        this.v_y = v_y;
        this.radius = radius;
        this.colour = colour;
        this.number = number;
        this.active = true;

        this.rewrite_ball();
    }

    rewrite_ball() {
        if(!this.active){
            return;
        }
        let ctx = this.canvas.getContext('2d');
        ctx.beginPath();
        ctx.ellipse(
            this.x, this.y,
            this.radius, this.radius,
            0, 0, 2 * Math.PI
        );
        ctx.fillStyle = this.colour;
        ctx.fill();
        ctx.strokeStyle = 'black';
        ctx.stroke();
        ctx.font = "10px Arial Black";
        ctx.fillStyle = "white";
        ctx.textAlign = "center"; 
        ctx.textBaseline = "middle";
        let Balltext = this.number === 0 ? '' : this.number.toString();
        ctx.fillText(Balltext, this.x, this.y);
    }
    
    move() {
        if (!this.active) {
            return;
        }
        this.x += this.v_x * 1;
        this.y += this.v_y * 1;

        this.v_x *= 0.98;
        this.v_y *= 0.98;

        if (Math.abs(this.v_x) < 0.2) {
            this.v_x = 0;
        }
        if (Math.abs(this.v_y) < 0.2) {
            this.v_y = 0;
        }

        this.wall_collision_check();

        for (let pocket of this.game.pockets) {
            if (((this.x - pocket.x) ** 2) + ((this.y - pocket.y) ** 2) <= pocket.r**2) {
                this.active = false;
                this.game.ball_potted(this);
                break;
            }
        }
    }


    wall_collision_check() {
        let width = this.canvas.width;
        let height = this.canvas.height;

        if (this.x - this.radius < 1) {
            this.v_x = -this.v_x;
            this.x = this.radius + 1;
        }
        if (this.x + this.radius > width - 1) {
            this.v_x = -this.v_x;
            this.x = width - this.radius - 1;
        }
        if (this.y - this.radius < 1) {
            this.v_y = -this.v_y;
            this.y = this.radius + 1;
        }
        if (this.y + this.radius > height - 1) {
            this.v_y = -this.v_y;
            this.y = height - this.radius - 1;
        }

    }

    is_moving() {
        return Math.abs(this.v_x) > 0 || Math.abs(this.v_y) > 0;
    }
}

class billiard{
    constructor(canvas) {
        this.canvas = document.querySelector('.billiard-game');
        this.first_player = 1;

        this.canvas.addEventListener('mousedown', (ev) => this.startShot(ev));
        this.canvas.addEventListener('mousemove', (ev) => this.update_aim_line(ev));
        this.canvas.addEventListener('mouseup', (ev) => this.shoot(ev));

        this.restartGame();

        this.game_timer = setInterval(() => this.ball_move(), 16);
    }

    getMousePos(event) {
        let rect = this.canvas.getBoundingClientRect();
        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }
    set_starting_player(player) {
        this.first_player = player;
        this.restartGame();
    }
    restartGame() {
        const ctx = this.canvas.getContext('2d');
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.balls = [];
        this.current_player = this.first_player;
        this.potted = {1: 0, 2: 0};
        this.game_over = false;
        this.place_cue_ball = false;
        this.just_shot = false;
        this.can_shoot = true;
        this.scored_this_turn = false;

        this.cue_start = null;
        this.mouse_current = null;

        this.pockets = [];
        this.drawPockets();
        this.setupBalls();
        this.updateInfo();
    }
    drawPockets() {
        let width = this.canvas.width;
        let height = this.canvas.height;
        let par = [
            [0, 0, 30],
            [Math.floor(width / 2), -10, 30],
            [width, 0, 30],
            [0, height, 30],
            [Math.floor(width / 2), height + 10, 30],
            [width, height, 30]
        ];
        this.pockets = []
        for (let el of par) {
            let ctx = this.canvas.getContext('2d');
            ctx.beginPath();
            ctx.ellipse(el[0], el[1],
                        el[2], el[2],
                        0, 0, 2 * Math.PI
            );
            ctx.fillStyle = 'black';
            ctx.fill();
            ctx.stroke();
            this.pockets.push({x: el[0], y: el[1], r: el[2]});
        }
    }
    renderPockets() {
        let ctx = this.canvas.getContext('2d');
        for (let pocket of this.pockets) {
            ctx.beginPath();
            ctx.arc(pocket.x, pocket.y, pocket.r, 0, 2 * Math.PI);
            ctx.fillStyle = 'black';
            ctx.fill();
            ctx.stroke();
        }
    }
    setupBalls() {
        let start_x = 600;
        let start_y = 200;
        let spacing = 2;
        let count = 1;
        for (let row = 0; row < 5; row++) {
            for (let j = 0; j < row+1; j++) {
                if (count > 15) {
                    return;
                }
                let x = start_x + row * 2 * 15 * Math.cos(Math.PI / 6);
                let y = start_y + (j - row / 2) * (2 * 15 + spacing);
                this.balls.push(new ball(this.canvas, this, x, y, 0, 0, 15, 'red', count));
                count++;
            }
        }
        this.cue_ball = new ball(this.canvas, this, 150, 200, 0, 0, 15, 'white', 0);
        this.balls.push(this.cue_ball);
    }
    startShot(event){
        if (this.game_over){
            return;
        }
        let mouse = this.getMousePos(event);
        if (this.place_cue_ball) {
            this.cue_ball = new ball(this.canvas, this, mouse.x, mouse.y, 0, 0, 15, 'white', 0);
            this.balls.push(this.cue_ball);
            this.place_cue_ball = false;
            this.can_shoot = true;
            this.updateInfo();
            return;
        }
        if (!this.can_shoot || this.cue_ball == null) {
            return;
        }
        let any_moving = false;
        for (let ball of this.balls) {
            if (ball.is_moving()) {
                any_moving = true;
                break;
            }
        }
        if (any_moving) {
            return;
        }
        let cue_x = this.cue_ball.x;
        let cue_y = this.cue_ball.y;
        let cue_r = this.cue_ball.radius;
        if (cue_r ** 2 >= (cue_x-mouse.x)**2 + (cue_y-mouse.y)**2){
            this.cue_start = {x: cue_x, y: cue_y};
            this.mouse_current = {x: mouse.x, y: mouse.y};
        }
    }

    update_aim_line(event) {
        if (this.cue_start) {
            this.mouse_current = this.getMousePos(event);
        }
    }

    shoot(event) {
        if (!this.cue_start || this.game_over || this.place_cue_ball) {
            return;
        }
        let mouse = this.getMousePos(event);
        let dx = this.cue_start.x - mouse.x;
        let dy = this.cue_start.y - mouse.y;
        this.cue_ball.v_x = dx * 0.2;
        this.cue_ball.v_y = dy * 0.2;
        this.just_shot = true;
        this.scored_this_turn = false;
        this.can_shoot = false;

        this.cue_start = null;
        this.mouse_current = null;
    }
    
    ball_move() {
        let ctx = this.canvas.getContext('2d');

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.renderPockets();

        let any_moving = false;
        for (let ball of this.balls) {
            if (ball.active) {
                ball.move();
                any_moving = any_moving || ball.is_moving(); 
            }
        }

        this.collision_check();

        if (this.cue_start && this.mouse_current && this.cue_ball) {
            ctx.beginPath();
            ctx.moveTo(this.cue_ball.x, this.cue_ball.y);
            ctx.lineTo(this.mouse_current.x, this.mouse_current.y);
            ctx.strokeStyle = 'white';
            ctx.setLineDash([3, 2]);
            ctx.stroke();
            ctx.setLineDash([]); 
        }

        for (let ball of this.balls) {
            ball.rewrite_ball();
        }

        if (this.just_shot && !any_moving) {
            this.resolve_turn();
            this.just_shot = false;
        }
    }

    collision_check() {
        for (let i = 0; i < this.balls.length; i++) {
            for (let j = i + 1; j < this.balls.length; j++) {
                let ball_1 = this.balls[i];
                let ball_2 = this.balls[j];
                if (!ball_1.active || !ball_2.active) {
                    continue;
                }
                let dx = ball_2.x - ball_1.x;
                let dy = ball_2.y - ball_1.y;
                let dist = Math.sqrt(dx ** 2 + dy ** 2);
                if (dist == 0) {
                    dist = 0.05;
                }
                if (dist < ball_1.radius + ball_2.radius) {
                    let nx = dx / dist;
                    let ny = dy / dist;
                    let p1 = ball_1.v_x * nx + ball_1.v_y * ny;
                    let p2 = ball_2.v_x * nx + ball_2.v_y * ny;
                    ball_1.v_x += (p2 - p1) * nx;
                    ball_1.v_y += (p2 - p1) * ny;
                    ball_2.v_x += (p1 - p2) * nx;
                    ball_2.v_y += (p1 - p2) * ny;
                    let overlap = ball_1.radius + ball_2.radius - dist + 0.1;
                    ball_1.x -= (overlap / 2) * nx;
                    ball_1.y -= (overlap / 2) * ny;
                    ball_2.x += (overlap / 2) * nx;
                    ball_2.y += (overlap / 2) * ny;

                }
            }
        }
    }

    ball_potted(ball) {
        if (ball.number === 0) {
            this.place_cue_ball = true;
            this.cue_ball = null;
            this.scored_this_turn = false;
            this.updateInfo();
        }
        else {
            this.potted[this.current_player] += 1;
            this.scored_this_turn = true;
            this.updateInfo();
        }
        this.balls = this.balls.filter(b => b !== ball);
    }

    updateInfo() {
        let bil_result = document.querySelector('#billiard-result');
        bil_result.textContent = `${this.get_player_name(this.current_player)}\n`;
        bil_result.textContent += `Points: ${this.potted[this.current_player]}\n`;
        console.log(this.potted)
        if (this.game_over){
            bil_result.textContent += `Game over\n`;
        }
        if (this.place_cue_ball){
            bil_result.textContent += `Place cue ball pls\n`;
        }

    }

    resolve_turn() {
        if (this.potted[this.current_player] >= 8) {
            this.game_over = true;
            this.can_shoot = false;
        }
        else {
            if (!this.scored_this_turn) {
                this.current_player = 3 - this.current_player;
                this.updateInfo();
            }
            if (this.place_cue_ball) {
                this.can_shoot = false;
            }
            else {
                this.can_shoot = true;
            }
        }
        this.scored_this_turn = false;
    }

    get_player_name(number) {
        let name1_textbox = document.querySelector('#first-player-name');
        let name2_textbox = document.querySelector('#second-player-name');

        if(number == 1){
            if (name1_textbox.value !== ""){
                return name1_textbox.value;
            }
            else{
                return "Player 1";
            }
        }
        else{
            if (name2_textbox.value !== ""){
                return name2_textbox.value;
            }
            else{
                return "Player 2";
            }
        }
    }

}

let play_billiard_btn = document.querySelector('#billiard-button');
let billiard_ggame = null;
play_billiard_btn.addEventListener('click', function() {
    let billiard_form = document.querySelector('.billiard-form');
    billiard_form.style.display = 'flex';
    
    
    billiard_ggame = new billiard();
})



let close_billiard_btn = document.querySelector('#close-billiard-menu');
close_billiard_btn.addEventListener('click', function() {
    let billiard_form = document.querySelector('.billiard-form');
    billiard_form.style.display = 'none';

    if (billiard_ggame !== null) {
        clearInterval(billiard_ggame.game_timer);
    }

    billiard_ggame = null;
})


