'use strict';
let crntScEl = 0;
let activ = 0;
let scarr = [0, 0];
let rd = document.querySelector('.diceicon');
let hold = document.querySelector('.hold');
let reset = document.querySelector('.reset');
let diceEl = document.querySelector('.diceroll');
let diceimg = document.querySelector('img');
diceEl.classList.add('hidden');

let currentScoreEl;
rd.addEventListener('click', function () {
    currentScoreEl = document.querySelector(`.pl${activ}`);
    const rand = Math.trunc(Math.random() * 6) + 1;
    diceEl.classList.remove('hidden');
    diceimg.src = `dice${rand}.png`;
    crntScEl += rand;
    currentScoreEl.textContent = crntScEl;
    if (rand === 1) {
        scarr[`${activ}`] += crntScEl;
        crntScEl = 0;
        currentScoreEl.textContent = 0;
        document.querySelector(`.sc${activ}`).textContent = scarr[`${activ}`];
        activ = (activ === 0) ? 1 : 0;
        if (activ === 1) {
            document.querySelector('.lbox').classList.remove('active');
            document.querySelector('.lbox').classList.add('inactive');
            document.querySelector('.rbox').classList.remove('inactive');
            document.querySelector('.rbox').classList.add('active');
        }
        else if (activ === 0) {
            document.querySelector('.lbox').classList.remove('inactive');
            document.querySelector('.lbox').classList.add('active');
            document.querySelector('.rbox').classList.remove('active');
            document.querySelector('.rbox').classList.add('inactive');
        }
    }
    if (scarr[`${activ}`] >= 100) {
        prompt(`player ${activ + 1} wins!`);
    }
});
hold.addEventListener('click', function () {
    if (scarr[`${activ}`] >= 100) {
        prompt(`player ${activ + 1} wins!`);
    }
    scarr[`${activ}`] += crntScEl;
    crntScEl = 0;
    currentScoreEl.textContent = 0;
    activ = (activ === 0) ? 1 : 0;
    if (activ === 1) {
        document.querySelector('.lbox').classList.remove('active');
        document.querySelector('.lbox').classList.add('inactive');
        document.querySelector('.rbox').classList.remove('inactive');
        document.querySelector('.rbox').classList.add('active');
    }
    else if (activ === 0) {
        document.querySelector('.lbox').classList.remove('inactive');
        document.querySelector('.lbox').classList.add('active');
        document.querySelector('.rbox').classList.remove('active');
        document.querySelector('.rbox').classList.add('inactive');
    }
});
