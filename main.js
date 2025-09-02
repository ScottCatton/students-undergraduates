var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Student = /** @class */ (function () {
    function Student(nameArg, ageArg, genderArg, nationalityArg) {
        this.name = nameArg;
        this.age = ageArg;
        this.gender = genderArg;
        this.nationality = nationalityArg;
    }
    Student.prototype.getNationality = function () {
        return this.nationality;
    };
    return Student;
}());
// End student class
var UnderGraduate = /** @class */ (function (_super) {
    __extends(UnderGraduate, _super);
    function UnderGraduate(nameArg, ageArg, genderArg, nationalityArg, batchArg, gpaArg) {
        var _this = _super.call(this, nameArg, ageArg, genderArg, nationalityArg) || this;
        _this.batch = batchArg;
        _this.GPA = gpaArg;
        return _this;
    }
    UnderGraduate.prototype.getNationality = function () {
        return this.nationality;
    };
    return UnderGraduate;
}(Student));
var underGrad1 = new UnderGraduate("Scott", 26, "Male", "Canadian", 10, 4.0);
console.log(underGrad1.getNationality());
