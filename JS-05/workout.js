export class Workout {
    constructor(exercise, minutes) {
        this.exercise = exercise;
        this.minutes = minutes;
    }

    description() {
        return this.exercise + ' — ' + this.minutes + ' мин.';
    }
}
