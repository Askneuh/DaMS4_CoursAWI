export class Student {
    id: number;
    firstname: string;
    name: string;
    program: string;
    programYear: number;
    price: number;
    subscribed: Date
    hidden: boolean

    constructor(id: number, firstname: string, name: string, program: string, programYear: number, price: number, subscribed: Date, hidden: boolean) {
        this.id = id
        this.firstname = firstname
        this.name = name
        this.program = program
        this.programYear = programYear
        this.price = price
        this.subscribed = subscribed
        this.hidden = hidden

    }
}
