// Função para redirecionar para o WhatsApp após enviar a mensagem
function sendMessage() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var message = document.getElementById("message").value;

    var whatsappMessage = `Olá, meu nome é ${name}. Meu e-mail é ${email}. Meu telefone é ${phone}. Minha mensagem é: ${message}`;
    
    // Criar link para abrir o WhatsApp com a mensagem
    var whatsappLink = `https://wa.me/5586999080635?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.location.href = whatsappLink; // Redireciona para o WhatsApp
}