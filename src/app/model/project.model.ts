export class Project {
    constructor(public id: number, public titre: string, public description: string, public image: string, public technologies: Technology[]) {}
}
export class Technology {
    constructor(public id: number, public nom: string) {}
}
export class Competence {
    constructor(public id: number, public nom: string, public niveau: number) {}
}

export class Message {
    constructor(public nom: string, public email: string, public sujet: string, public message: string) {}  }