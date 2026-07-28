// currentCalculator.js

class CurrentCalculator {

    constructor(current) {
        this.current = current;
    }

    calculate() {

        console.log("Current:");
        console.log(this.current + " A");

        return this.current;

    }

}

export default CurrentCalculator;