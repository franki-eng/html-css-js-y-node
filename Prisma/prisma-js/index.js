import { PrismaClient} from '@prisma/client'

const prisma = new PrismaClient();
main();

async function main () {


    // * De esta forma estamos obteniendo todos los usuarios y sus respectivos posts, con el include le decimos que nos traiga tambien los post de estos mismo
    const users = await prisma.user.findMany({
        include: {
            posts: true
        }
    });

    // aca estamos imprimiendo los usuarios y sus respectivos posts
    users.forEach( user => {
        console.log('------------');
        console.log(`User:  ${user.name}`);
        console.log(`Email:  ${user.email}`);
        
        if(user.posts.length){
            console.log('   Posts:');
            user.posts.forEach( post => {
                console.log(`Title: ${post.title}`);
                console.log(`Content: ${post.content}`);
            });
        }
    });



    // * Esta forma es un poco mas rapida para crear un usuario y a la vez un post de este mismo
    // const newUser = await prisma.user.create({
    //     data: {
    //         name: 'marco',
    //         email: 'marco@gmail.com',
    //         posts: {
    //             create: {
    //                 title: 'Hello World',
    //                 content: 'This is my first post'
    //             }
    //         }
    //     }
    // });

    // console.log({newUser});

    // console.log(await prisma.user.findMany());



    // * aca estamos creando un usuario y un post de este mismo pero de forma separada
    // const newUser = await prisma.user.create({
    //     data: {
    //         name: 'Alice',
    //         email: 'Alice@gmail.com'
    //     }
    // });

    // console.log(newUser);

    // const newPost = await prisma.post.create({
    //     data: {
    //         title: 'Hello World',
    //         content: 'This is my first post',
    //         authorId: newUser.id,
    //         author: {
    //             connect: {
    //                 id: newUser.id
    //             }
    //         }
    //     }
    // });

    // estas 2 formas son iguales, cumplen la misma función
    // authorId: newUser.id,
    // author: {
    //     connect: {
    //         id: newUser.id
    //     }
    // }

    // console.log({newPost});

}