@echo off
echo [i] Inicializando o repositorio local...
git init

echo [i] Adicionando todos os arquivos ao index...
git add .

echo [i] Realizando o commit das alteracoes...
git commit -m "Fix upload de fotos, logo 3D giratorio, titulo estatico e suporte a rede externa"

echo [i] Configurando a branch principal como 'main'...
git branch -M main

echo [i] Configurando a URL do repositorio remoto com autenticacao por Token...
git remote remove origin >nul 2>&1
git remote add origin https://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@github.com/Cotinguiba/Guimaraes-doces2.git

echo [i] Enviando o projeto para o GitHub (push)...
git push -u origin main

echo [+] Projeto enviado com sucesso para o GitHub!
pause
