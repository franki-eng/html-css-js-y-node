
const emailTemplate = `
    <div>
        <h1>HI, {{name}} </h1>
        <p>Thanks you for your order </p>
    </div>
`;

// de esta manera estamos exportando varibles o cualquier cosa, es recomendable hacerlo como un objeto
module.exports = {
    emailTemplate,
};