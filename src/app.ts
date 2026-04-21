import { yarg } from './config/plugins/args.plugin';
import { ServerApp } from './presentation/server-app';



// console.log(process.env);
// const [tsnode, app, ...args] = process.argv;
// console.log( args );


// console.log(process.argv);
// console.log(yarg);
// console.log(yarg.b);

//Async await en el root de la aplicació no es pot fer
//S'ha de fer amb una funció autoinvocada

// (() => {
//     console.log('Ejecutado');
// })();


(async() => {
    await main();
    // console.log('fin de programa');
    
})();


async function main() {
    // console.log('Main ejecutado');
    // console.log( yarg.base );
    // console.log( yarg);
    const { b:base, l:limit, s:showTable, n:fileName, d:fileDestination} = yarg;
    // console.log( yarg );
    ServerApp.run({ base, limit, showTable, fileName, fileDestination  });
}