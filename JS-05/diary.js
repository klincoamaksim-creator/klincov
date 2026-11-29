import { Workout } from './workout.js';

export class Diary {
    constructor() {
        this.workouts = [];
    }

    add(exercise, minutes) {
        this.workouts.push(new Workout(exercise, minutes));
    }

    totalMinutes() {
        let total = 0;
        for (const workout of this.workouts) {
            total += workout.minutes;
        }
        return total;
    }
}
