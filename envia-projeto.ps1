# Script PowerShell para realizar commit e enviar as alterações para o GitHub
Write-Output "[i] Inicializando o repositório local..."
git init

Write-Output "[i] Adicionando todos os arquivos ao index..."
git add .

Write-Output "[i] Realizando o commit das alterações..."
git commit -m "Fix upload de fotos, logo 3D giratorio, titulo estatico e suporte a rede externa"

Write-Output "[i] Configurando a branch principal como 'main'..."
git branch -M main

Write-Output "[i] Configurando a URL do repositório remoto com autenticação por Token..."
git remote remove origin 2>$null
git remote add origin "https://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@github.com/Cotinguiba/Guimaraes-doces2.git"

Write-Output "[i] Enviando o projeto para o GitHub (push)..."
git push -u origin main

Write-Output "[+] Projeto enviado com sucesso para o GitHub!"
