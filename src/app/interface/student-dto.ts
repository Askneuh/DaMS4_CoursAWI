export interface StudentDto {
    id? : number // pas défini à la création d'un student défini par l'API REST
    firstname : string
    name : string
    program : string
    programYear : number
    price : number
    subscribed : Date
    hidden:boolean
}
