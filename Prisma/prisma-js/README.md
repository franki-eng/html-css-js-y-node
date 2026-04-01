

aca estan los pasos para poder trabajar con prisma o mejor dicho los comando  necesarios
1. Iniciamos el packegeJson con     npm init -y
2. instalamos prisma como dependcia de desarrollo con   npm install prisma -D
3. Inicializamos con que provedor de base de datos trabajaremos con el comando      npx prisma init --datasource-provider "provedor"
4. luego creamos los modulos o mejor dicho la distribucion de la tabla en el prisma Schema con      npx prisma migrate dev   o  npx prisma migrate dev --name "nombre"
5. Nos pedira un nombre y le asignamos el nombre que deseamos