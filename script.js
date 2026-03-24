function descobrirCavaleiro() {
    const inputData = document.getElementById('dataNascimento').value;
    
    if (!inputData) {
        alert('Eleve seu cosmo e preencha uma data válida!');
        return;
    }

    const data = new Date(inputData + 'T00:00:00'); 
    const dia = data.getDate();
    const mes = data.getMonth() + 1; 

    let cavaleiro = "";
    let poder = "";
    let imagem = ""; // <-- Nova variável para guardar o link da imagem

    if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) {
        cavaleiro = "Mu de Áries";
        poder = "Mestre da telecinese e criador da invulnerável Muralha de Cristal.";
        imagem = "https://ovicio.com.br/wp-content/uploads/2023/04/20230428-ovicio-os-cavaleiros-do-zodiaco-10-fatos-mu-de-aries.jpg";
    } else if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) {
        cavaleiro = "Aldebaran de Touro";
        poder = "Força física inigualável. Seu golpe letal é o Grande Chifre.";
        imagem = "https://ovicio.com.br/wp-content/uploads/2023/04/20230430-ovicio-os-cavaleiros-do-zodiaco-aldebaran-de-touro.jpg";
    } else if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) {
        cavaleiro = "Saga de Gêmeos";
        poder = "Controla mentes e destrói galáxias inteiras com a Explosão Galáctica.";
        imagem = "https://i0.wp.com/guarientoportal.com/wp-content/uploads/2022/07/Saga-Lenda-dos-Defensores.jpg?resize=1024%2C576&ssl=1";
    } else if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) {
        cavaleiro = "Máscara da Morte de Câncer";
        poder = "Capaz de enviar a alma de seus oponentes direto para as Ondas do Inferno.";
        imagem = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8amz8v6gl_GufDpPxVoCWrC_0jhswxfJLCw&s";
    } else if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) {
        cavaleiro = "Aiolia de Leão";
        poder = "Dispara milhões de golpes na velocidade da luz com o Relâmpago de Plasma.";
        imagem = "https://i.pinimg.com/736x/fd/4a/da/fd4adae1184671bbe0924041bfa4af33.jpg";
    } else if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) {
        cavaleiro = "Shaka de Virgem";
        poder = "O homem mais próximo de Deus. Retira os sentidos dos inimigos com o Tesouro do Céu.";
        imagem = "https://sm.ign.com/ign_br/screenshot/default/shaka-de-virgem-meditand_kq84.jpg";
    } else if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) {
        cavaleiro = "Dohko de Libra";
        poder = "Mestre do Cólera dos Cem Dragões e o justo guardião das 12 Armas de Libra.";
        imagem = "https://i.pinimg.com/736x/0c/0e/ba/0c0ebaa5be7061a847fc842c092b63e0.jpg";
    } else if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) {
        cavaleiro = "Milo de Escorpião";
        poder = "Paralisa e destrói o sistema nervoso central com os 15 golpes da Agulha Escarlate.";
        imagem = "https://i.pinimg.com/736x/79/77/7b/79777b404f009b1a8417e1af92a4c33c.jpg";
    } else if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) {
        cavaleiro = "Aiolos de Sagitário";
        poder = "O leal herói que empunha o arco dourado e a Flecha da Justiça.";
        imagem = "https://i.pinimg.com/736x/a0/b4/7f/a0b47f9d5da2e6390608bdce93da1feb.jpg";
    } else if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) {
        cavaleiro = "Shura de Capricórnio";
        poder = "Seus braços e pernas são tão afiados quanto a própria espada sagrada Excalibur.";
        imagem = "https://ovicio.com.br/wp-content/uploads/2023/05/20230507-shura_de_capricornio_espectro_02.jpg";
    } else if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) {
        cavaleiro = "Camus de Aquário";
        poder = "O mago do gelo. Congela qualquer coisa com a Execução Aurora no zero absoluto.";
        imagem = "https://ovicio.com.br/wp-content/uploads/2023/05/20230508-camus-aquario.png";
    } else if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) {
        cavaleiro = "Afrodite de Peixes";
        poder = "Luta usando as belas, porém mortais, Rosas Diabólicas Reais.";
        imagem = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOCzco8yvGHh-tWXzlDpLDgiIT4DB9Jjb_yQ&s";
    }

    const divResultado = document.getElementById('resultado');
    
    // Injeta o HTML dinamicamente agora com a tag <img> incluída
    divResultado.innerHTML = `
        <h2>✨ ${cavaleiro} ✨</h2>
        <img src="${imagem}" alt="Imagem do cavaleiro ${cavaleiro}" class="img-cavaleiro">
        <p><strong>Poder:</strong> ${poder}</p>
    `;
    divResultado.classList.remove('escondido');
    divResultado.style.display = 'block';
}