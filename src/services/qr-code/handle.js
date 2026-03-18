import qr from "qrcode-terminal";
import chalk from "chalk";
import handle from "./handle.js";

async function handle (err, result) {

        if(err){
            console.log("ERROR ON APPLICATION");
            return;
        }

        const isSmall = result.type == 2;
        qr.generate(result.link, { small: isSmall }, (qrcode) => {
            console.log(chalk.green.bold("QR CODE GERADO COM SUCESSO: \n"));
            console.log(qrcode);
        });
}

export default handle;