const users = [
    {
        id:1,
        name: 'Pedro'
    },
    {
        id:2,
        name: 'Juan',
    }
];

const getUserById = (id, callback) => {
    const user = users.find( (user) =>{
        return user.id === id;
    });

    if(!user){
        return callback(`User not found with id ${id}`);
    }

    callback(null, user);
}

module.exports = {
    getUserById,
}