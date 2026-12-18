    let student1 = {
    name: "Hossam Ahmed",
    age: 20,
    jobTitle: "Frontend Developer",
    isManager: false,
    address: { country: "Egypt", city: "Cairo" },
    skills: ["HTML", "CSS", "JavaScript", "React"],
    grade: [50, 60 ,70 ],
  };


  let student2 = {
    name: "Ahmed Ali",
    age: 28,
    jobTitle: "Frontend Developer",
    isManager: true,
    address: { country: "Egypt", city: "Cairo" },
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    grade: [80, 50, 90],
  };


  let student3 = {
    name: "Mohmed Ahmed",
    age: 38,
    jobTitle: "Frontend Developer",
    isManager: false,
    address: { country: "Egypt", city: "Alex" },
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    grade: [90, 80, 60],
};




var students = [student1, student2, student3];
console.log(typeof students);
console.log(students.length);

console.log(students[0].name);
console.log(students[2].name);

// easy way to get the sum of the grades
console.log(student1.grade[0] + student1.grade[1] + student1.grade[2]);

var total= 
students [0] .grade[0]+
students [0] .grade[1]+
students [0] .grade[2];

console.log(total / students[1].grade.length);
