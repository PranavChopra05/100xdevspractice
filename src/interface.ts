
interface UserType {
    name:string,
    age: number
}

let user: UserType = {
    name: "Pranav",
    age: 19
}


//interfaces and types

interface Employee{
    name: string,
    age: number
}

interface Manager{
    name: string,
    department: string
}

type TeamLead = Employee & Manager