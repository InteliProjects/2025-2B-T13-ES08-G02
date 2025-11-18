exports.handler = async (event) => {
    // O 'event' aqui será o payload enviado pela process_data
    console.log("📨 --- INICIANDO ENVIO DE EMAIL ---");
    console.log("Para:", event.destinatario || "Admin");
    console.log("Assunto:", event.assunto);
    console.log("Corpo da Mensagem:", event.mensagem);
    console.log("📨 --- EMAIL ENVIADO (SIMULAÇÃO) ---");
  
    return { statusCode: 200, body: "Email enviado (mock)" };
  };