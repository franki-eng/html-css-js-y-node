const buildMakePerson = ( getUUID, getAge ) => {
    return ({ name, birthdate}) => {
        
        return {
            id: getUUID(),
            name,
            birthdate,
            age: getAge(birthdate)
        }
    }
}

module.exports = {
    buildMakePerson,
}

/* const obj = {
    name: 'Frank',
    birthdate: "2006-08-09"
};

const person = buildPerson(obj);

console.log(person); */