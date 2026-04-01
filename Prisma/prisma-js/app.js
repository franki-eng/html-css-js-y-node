import { PrismaClient} from '@prisma/client'

const prisma = new PrismaClient();
main();

async function main () {
    //* Esto es para poder añadir elementos a la base de datos
    // const nameUser = 'ñawi'
    // const newUser = await prisma.user.create({
    //     data: {
    //         name: `${nameUser}`,
    //         email: `${nameUser}.dcl0@gmail.com`
    //     }        
    // })  
    // console.log({newUser});

    //* Esto es para poder ver todos los elementos de la base de datos
    // const allUsers = await prisma.user.findMany();
    // console.log({allUsers});

    //* Estamos imprimiento todos los datos con ayuda de un map
    // allUsers.map(user => {
    //     console.log(`
    //         - Nombre: ${user.name} 
    //         - Email: ${user.email}
    //     `);
    // });

    //* Esto es para poder ver un solo elemento de la base de datos
    // const users = await prisma.user.findFirst({
    //     where: {
    //         email: 'frank.dcl20@gmail.com'
    //     }
    // });
    // console.log({users});


    //* Esto es para poder eliminar un elemento de la base de datos
    try {
        const userDelete = await prisma.user.delete({
            where: {
                id: 1
            }
        });
        // * Este devuelve el elemento que fue eliminado
        console.log({userDelete});
        return;
    } catch (error) {
        console.log('User with id not found');
    }


    //* Esto es para poder actualizar un elemento de la base de datos
    // const updateUser = await prisma.user.update({
    //     where: {
    //         id: 2
    //     },
    //     data: {
    //         name: 'Juan',
    //         lastName: 'Perez',
    //         email: 'Juanito@gmail.com'
    //     }
    // });
    // console.log({updateUser});

    
    //Estamos usando el upsert, que es como un condicional que si elemento no existe lo crea, y si existe lo actualiza
    const upsertUser = await prisma.user.upsert({
        where: {
            email: 'Juanito@gmail.com'
        },
        create: {
            name: 'Dilan Grande',
            lastName: 'Cruz',
            email: 'Dilan@gmail.com'
        },
        update: {
            name: 'federico',
            lastName: 'Ñatasar',
        }
    });  
    
    console.log({upsertUser});
}

