class Switch {

    constructor(id) {
        this.id = id;
        this.type = "switch";
        this.state = false;
        this.terminals = {
            left: null,
            right: null
        };
    }

}

export default Switch;