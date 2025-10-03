module.exports ={
    apps:[{
        name: "app-api-botCx", //nombre
        script: "./botCx.js", // de donde sale el js
        watch : false, /**
                        si es falso no re reincia si modificamos el codigo
                        pero si es verdader cada que modifiquemos el codigo se reiniciara el bot 
                        */ 
        max_memory_restart: '1000M', //reset de la memoria cada que llegue al limite marcado 
        cron_restart: "00 07 * * *", //SE LE ESTABLE UN HORARIO PARA REINICIAR LA APP EN ESTE CASO A LAS 7:00 AM
        env: {
            NODE_ENV: "development",
        },
        env_production: {
            NODE_ENV: "production",
            }
        }
    ]
}