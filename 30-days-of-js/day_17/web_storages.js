// day 17

// level 1
// write this in a browser console to actually put it in your browsers local storage

localStorage.setItem('firstName', 'Max')
localStorage.setItem('lastName', 'Sun')
localStorage.setItem('age', 19)
localStorage.setItem('country', 'USA')
localStorage.setItem('city', 'Los Angeles')

// level 2

const student = {
    firstName: "Max",
    lastName: "Sun",
    age: 19,
    skills: ["Calisthenics"],
    country: "USA",
    enrolled: true
}

const studentText = JSON.stringify(student)
localStorage.setItem("student", studentText)
