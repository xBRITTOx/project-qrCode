import chalk from "chalk";

const promptQRCode = [

    {
        name:"link",
        description: chalk.blue("DIGITE O LINK PARA GERAR O QR CODE: "),
    },
    {
        name:"type",
        description: chalk.blue("ESCOLHA ENTRE O TIPO DE QR CODE (1- NORMAL ou (2-TERMINAL: "),
        pattern: /^[1-2]$/,
        message: chalk.red.italic ("DIGITE APENAS 1 OU 2"),
        required: true,
    },

];

export default promptQRCode;