const form = document.getElementById('registerForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    nome: form.nome.value,
    sobrenome: form.sobrenome.value,
    cpf: form.cpf.value,
    data_nascimento: form.data_nascimento.value,
    email: form.email.value,
  };

  try {
    const response = await fetch('http://localhost:3000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      message.style.color = 'green';
      form.reset();
    } else {
      message.style.color = 'red';
    }
    message.textContent = result.message;
  } catch (error) {
    message.style.color = 'red';
    message.textContent = 'Erro ao conectar com o servidor.';
  }
});
