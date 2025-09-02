class Student {
  name: string;
  age: number;
  gender: string;
  nationality: string;

  constructor(
    nameArg: string,
    ageArg: number,
    genderArg: string,
    nationalityArg: string
  ) {
    this.name = nameArg;
    this.age = ageArg;
    this.gender = genderArg;
    this.nationality = nationalityArg;
  }

  getNationality(): string {
    return this.nationality;
  }
}
// End student class

class UnderGraduate extends Student implements IUnderGraduate {
  batch: number;
  GPA: number;

  constructor(
    nameArg: string,
    ageArg: number,
    genderArg: string,
    nationalityArg: string,
    batchArg: number,
    gpaArg: number
  ) {
    super(nameArg, ageArg, genderArg, nationalityArg);
    this.batch = batchArg;
    this.GPA = gpaArg;
  }

  getNationality(): string {
    return this.nationality;
  }
}

interface IUnderGraduate {
  name: string;
  age: number;
  gender: string;
  nationality: string;
  batch: number;
  GPA: number;

  getNationality(): string;
}

let underGrad1 = new UnderGraduate("Scott", 26, "Male", "Canadian", 10, 4.0);
console.log(underGrad1.getNationality());
