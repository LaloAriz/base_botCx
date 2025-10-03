    const { createBot, createProvider, createFlow, addKeyword } = require('@bot-whatsapp/bot')
    const QRPortalWeb = require('@bot-whatsapp/portal')
    const BaileysProvider = require('@bot-whatsapp/provider/baileys')
    const JsonFileAdapter = require('@bot-whatsapp/database/json')

    const path = require('path')
    const fs = require('fs')
    const { text } = require('stream/consumers')

    /**
     * Utilidad para cargar archivos de texto desde la caprtea de /mensajes
     */
    const getText = (FileName) => fs.readFileSync(path.join(__dirname, 'mensajes', FileName), 'utf-8')
    /**
     * Funcion para normalizar los textos (acentos,espacios y mayusculas)
     */
    const normalizar =(texto) => {
        return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")//quitara las tildes
        .replace(/\s+/g, ' ')//doble espacio
        .trim()
    } 
    /**
     * cargar keywords desde keyWords
     */
    const getKeywords = (fileName) => {
        try{
            const ruta = path.join(__dirname,'keyWords',fileName)
            const data = fs.readFileSync(ruta, 'utf-8')
            return data
            .split('\n')
            .map(x => normalizar(x)) //se aplica limpieza en cada linea
            .filter(Boolean)
        } catch (err){
            console.error(`Error al leer la keyword/${fileName}:`, err)
            return[]
        }
    }
    /**
     * Intenciones: cada una tiene keywords, texto a responder, y opcionalmente imagen
     */
    const intenciones = [//inicio de intenciones
        {//inicio horairos
            nombre: 'horario',
            keywords: getKeywords('keyHorario.txt'),
            contenidos: [
                {texto: 'presentacionBot.txt'},
                {texto: 'horarios.txt'},
                {texto:'asesores.txt'},
            ],
        },//fin horarios
        {//inicio precios
            nombre: 'precios',
            keywords: getKeywords('keyPrecios.txt'),
            contenidos: [
                {texto: 'presentacionBot.txt'},
                {
                    texto: 'preciosGranFormato.txt',
                    media: path.join(__dirname, 'imagenes', 'granFormato.jpg'),
                },
                {
                    texto: 'preciosOffset.txt',
                    media: path.join(__dirname, 'imagenes', 'offset.jpg'),
                },
                {texto:'asesores.txt'},
            ],
        },//fin precios
        {//ubicacion
            nombre: 'ubicacion',
            keywords: getKeywords('keyUbicacion.txt'),
            contenidos :[
                {texto: 'presentacionBot.txt'},
                {texto:'ubicacion.txt'},
                {texto:'asesores.txt'}
            ]
        },//fin ubicacion 
        {//datos bancarios inicio
            nombre:'datosBancarios',
            keywords:getKeywords('keyDatosBancarios.txt'),
            contenidos: [
                {texto: 'presentacionBot.txt'},
                {
                texto:'datosBancarios.txt',
                media: path.join(__dirname,'imagenes','datosBancarios.jpg')
                },
                {texto:'asesores.txt'}
            ]
        },//fin datos bancarios
    {//formato de lona
        nombre:'como enviar mi lona',
        keywords: getKeywords('keyEnviarMiLona.txt'),
        contenidos: [
                {texto: 'presentacionBot.txt'},
            {
            texto:'comoEnviarMiLona.txt',
            media: path.join(__dirname,'imagenes','comoEnviarMiLona.jpg')
            },
            {texto:'asesores.txt'}
        ]
    },//fin formato de archivo
        {//inico correo
            nombre:'correos',
            keywords: getKeywords('keyCorreos.txt'),
            contenidos:[
                {texto: 'presentacionBot.txt'},
                {texto:'correos.txt'},
                {texto:'asesores.txt'}
            ]
        },//fin correo
        {//inicio muro grafico
            nombre:'calendarioBolsillo',
            keywords: getKeywords('keyCalendarioBolsillo.txt'),
            contenidos:[
                {texto: 'presentacionBot.txt'},
                {
                    texto:'calendarioBolsillo.txt',
                    media: path.join(__dirname,'imagenes','calendarioBolsillo.jpg')
                },
                {texto:'asesores.txt'}
            ]
        },//fin muro grafico
        {//inicio Roll Up
            nombre:'rollUp',
            keywords: getKeywords('keyRollUp.txt'),
                contenidos:[
                    {texto: 'presentacionBot.txt'},
                    {
                        texto:'rollUp.txt',
                        media: path.join(__dirname,'imagenes','rollUp.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//fin Roll Up
        {//sublimacion de tazas
            nombre:'sublimacionTazas',
            keywords: getKeywords('keySublimacionTaza.txt'),
                contenidos:[
                {texto: 'presentacionBot.txt'},
                {
                    texto:'sublimacionTazas.txt',
                    media: path.join(__dirname,'imagenes','tazaSublimacion.jpg')
                },
                {texto:'asesores.txt'}
            ]
        },//fin sublimacion de tazas
        {//inicio corte en rigido
            nombre:'corteEnRigido',
            keywords: getKeywords('keyCorteEnRigido.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {
                        texto:'corteEnRigido.txt',
                        media: path.join(__dirname,'imagenes','corteEnRigido.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//fin de corte en rigido
        {//inicio tarros de sublimacon
            nombre:'flagBanner',
            keywords: getKeywords('keyFlagBanner.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {
                        texto:'flagBanner.txt',
                        media: path.join(__dirname,'imagenes','flagBanner.jpg')
                    },
                    {texto:'asesores.txt'}
                ]

        },//final tarros de sublimacion
        {//inicio de mouse pad
            nombre:'mousePad',
            keywords: getKeywords('keyMousePad.txt'),
                contenidos: [
                    {texto: 'presentacionBot.txt'},
                    {
                        texto:'mousePad.txt',
                        media: path.join(__dirname,'imagenes','mousePad.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//final mouse pad
        {//inicio playeras
            nombre:'playeras',
            keywords: getKeywords('keyPlayeras.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {   
                        texto:'playeras.txt',
                        media:path.join(__dirname,'imagenes','playeras.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//final playeras de sublimacion
        {//inicio de credenciales
            nombre:'credencialespvc',
            keywords: getKeywords('keyCredencialesPVC.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {
                        texto: 'credencialesPVC.txt',
                        media: path.join(__dirname,'imagenes','credencialesPVC.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },// final credenciales pvc
        {//inicio DTF
            nombre:'DTF',
            keywords:getKeywords('keyDtf.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {
                        texto:'dtf.txt',
                        media: path.join(__dirname,'imagenes','DTF.jpg')
                    },
                    {texto: 'asesores.txt'}
                ]
        },//final DTF
        {//realizar pedido
            nombre:'barnizAregistro',
            keywords: getKeywords('keyBarnizAregistro.txt'),
                contenidos:[
                    {texto: 'presentacionBot.txt'},
                    {
                        texto:'barnizAregistro.txt',
                        media: path.join(__dirname,'imagenes','barnizAregistro.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//final realizar pedido
        {//inicio de clausulas
            nombre:'Facturas',
            keywords: getKeywords('keyFacturas.txt'),
                contenidos:[
                    {texto:'presentacionBot.txt'},
                    {
                        texto:'facturas.txt',
                        media: path.join(__dirname,'imagenes','facturas.jpg')
                    },
                    {texto:'asesores.txt'}
                ]
        },//final de clausulas

    ]//final de inteciones

    /**
     * Generar flujos automáticamente desde las intenciones
     */
    const estadoUsuarios ={}
    const MINUTOS_DE_PAUSA =20
    const mainFlow = addKeyword([]) // Detecta cualquier mensaje
        .addAction(async (ctx, {flowDynamic}) =>{
                const mensaje = normalizar(ctx.body)
                const numero = ctx.from
                const ahora = Date.now()
                /**
                 * veridica si el mensaje es "bot" => despusar
                 */
                if (mensaje.includes('bot')){
                    if(!estadoUsuarios[numero]){
                        estadoUsuarios[numero] = { pausado: false, ultimaInteraccion: ahora}
                    }else {
                        estadoUsuarios[numero].pausado = false
                        estadoUsuarios[numero].ultimaInteraccion = ahora
                    }
                    return
                }
            try{
                /**
                 * verifica si el mensaje proviene de un grupo de WhatSapp
                 * los grupos tienen un ID que termina en "@g.us"
                 */
                if (ctx.key.remoteJid.endsWith('@g.us')){
                    return //si es un grupo no realiza nada y salimos
                }
                /**
                 * inicializa el estado si no existe
                 */
                if (!estadoUsuarios[numero]){
                    estadoUsuarios[numero] ={
                        pausado: false,
                        ultimaInteraccion:ahora
                    }
                }
                /**
                 * verifica si el mensaje es "asesor" => pausar
                 */
                if (mensaje.includes('asesor')){
                    estadoUsuarios[numero].pausado = true
                    estadoUsuarios[numero].ultimaInteraccion = ahora
                    return //NO respondera
                }
                /**
                 * si esta pausa verifica si ya pasaron 20 minutos
                 */
                const minutosPasados = (ahora - estadoUsuarios[numero].ultimaInteraccion) /60000
                if (estadoUsuarios[numero].pausado && minutosPasados < MINUTOS_DE_PAUSA){
                    return //sigue pausadoy no respondera el bot
                }
                /**
                 * si pasan mas de 20 minutos se reactivara el bot
                 */
                if (estadoUsuarios[numero].pausado && minutosPasados >= MINUTOS_DE_PAUSA ) {
                    estadoUsuarios[numero].pausado = false
                    /**
                     * podemos meter mensjes dentro de este bloque usando un await flowDynamic('')
                     * si es que es necesario
                     */
                }
                /**
                 * Actyaliza ahora la ultima interaccopm
                 */
                estadoUsuarios[numero].ultimaInteraccion = ahora
                //---------inico de menu interactuvi------
                const saludos = getKeywords('saludos.txt')
                if (saludos.includes(mensaje)) {
                    const menuTexto = getText('menu.txt')//de carpeta mensajes
                    await flowDynamic([{body: menuTexto}])
                    return
                }
                /**
                 * empieza la busqueda de intenciones
                 */
                //convierte mensajes a minusculas
            // const mensaje = ctx.body.toLowerCase()
                const respuestas = []
                /**
                 * recorremos cada intencion definida en arreglo
                 */
                for (const intencion of intenciones){
                    const coincide = intencion.keywords.some(keyword => 
                        mensaje.includes(normalizar(keyword))
                    )
                    if (coincide){
                        for (const contenido of intencion.contenidos){
                            const body = getText(contenido.texto)
                            respuestas.push(
                                contenido.media ? {body, media: contenido.media } : {body}
                            )
                        }
                    }
                }
                // 📤 Si encontramos respuestas, las enviamos
                if (respuestas.length > 0) {
                    await flowDynamic(respuestas)
                } /*else {
                    // ❌ Si no se encontró coincidencia
                    await flowDynamic('⚠️ No pude encontrar información relacionada. ¿Puedes reformular tu pregunta?')
                }*/
            } catch (err) {
                console.error('❌ Error al procesar múltiples intenciones:', err)
                await flowDynamic('⚠️ Hubo un error al enviar la información.')
            }
        })


    /**
     * Inicia el bot con los flujos generados
     */
    const main = async () => {
        const adapterDB = new JsonFileAdapter()
        const adapterFlow = createFlow([mainFlow,]) // Agrega todos los flows generados por intenciones
        const adapterProvider = createProvider(BaileysProvider,{
            sessionId: 'botCx'//sesion personalizada
        })

        createBot({
            flow: adapterFlow,
            provider: adapterProvider,
            database: adapterDB,
        })

        QRPortalWeb({port: 3001}) // Muestra el QR web
    }

    main()
