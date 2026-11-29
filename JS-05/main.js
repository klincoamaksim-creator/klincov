import { Diary } from './diary.js';

const form = document.querySelector('#form');
const exerciseInput = document.querySelector('#exercise');
const minutesInput = document.querySelector('#minutes');
const error = document.querySelector('#error');
const list = document.querySelector('#training');
const total = document.querySelector('#total');

const diary = new Diary();

function render() {
    list.replaceChildren();

    for (const workout of diary.workouts) {
        const item = document.createElement('li');
        item.textContent = workout.description();
        list.append(item);
    }

    total.textContent = 'Всего минут: ' + diary.totalMinutes();
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const exercise = exerciseInput.value.trim();
    const minutes = minutesInput.valueAsNumber;

    if (!exercise || exercise.length > 60 || !Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
        error.textContent = 'Введи название до 60 символов и длительность от 1 до 180 минут.';
        return;
    }

    diary.add(exercise, minutes);
    form.reset();
    error.textContent = '';
    render();
});

render();
