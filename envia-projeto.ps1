# Script para inicializar o repositório git e enviar para o GitHub
Write-Output "[i] Inicializando o repositório local..."
git init

Write-Output "[i] Adicionando todos os arquivos ao index..."
git add .

Write-Output "[i] Realizando o commit inicial..."
git commit -m "Initial commit - Guimarães Doces"

Write-Output "[i] Configurando a branch principal como 'main'..."
git branch -M main

Write-Output "[i] Configurando a URL do repositório remoto com autenticação por Token..."
# Remove o remote 'origin' se ele já existir para evitar conflitos
git remote remove origin 2>$null
git remote add origin "https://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@github.com/Cotinguiba/Guimaraes-doces2.git"

Write-Output "[i] Enviando o projeto para o GitHub (push)..."
git push -u origin main

Write-Output "[+] Projeto enviado com sucesso!"
