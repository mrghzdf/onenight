# One Night PT-BR

App mobile (React Native + Expo) para conduzir partidas de **One Night Ultimate Werewolf** com narração em português do Brasil, seleção de papéis e trilha de fundo.

## 📲 Baixar e jogar no Android

[![BAIXAR APLICATIVO PARA ANDROID](https://img.shields.io/badge/BAIXAR%20APLICATIVO-ANDROID-2E7D32?style=for-the-badge&logo=android&logoColor=white)](https://github.com/mrghzdf/onenight/releases/latest/download/one-night-ptbr-release.apk)

**Gratuito • Em português • Funciona offline**

### Como instalar

1. Toque no botão verde acima para baixar a versão mais recente.
2. Abra o arquivo APK baixado no seu celular e confirme a instalação. Se necessário, permita a instalação pela origem do download; depois desative essa permissão.
3. Abra o One Night, escolha os personagens e comece a jogar!

Se já tiver o aplicativo, instale a atualização por cima da versão anterior. Não é necessário desinstalar.

[Baixar APK diretamente](https://github.com/mrghzdf/onenight/releases/latest/download/one-night-ptbr-release.apk) · [Ver versões disponíveis](https://github.com/mrghzdf/onenight/releases)

> O botão sempre baixa a versão mais recente. Não precisa baixar o código-fonte nem o APK antigo da raiz do repositório.

## Narração (Android)

A versão 2.1.5 inclui 42 falas do narrador masculino Samsung em Português (Brasil). Na opção **Automático**, o aplicativo reproduz os MP3 diretamente do APK, sem depender do TTS do Android, internet ou configuração de acessibilidade. As vozes do sistema continuam disponíveis para seleção manual.

### Versões anteriores ou vozes nativas personalizadas

Para utilizar uma voz do próprio Android em vez do narrador embutido, siga os passos abaixo. Não é necessário ativar o TalkBack.

1. Instalar ou atualizar o [serviço de reconhecimento e síntese de voz do Google](https://play.google.com/store/apps/details?id=com.google.android.tts).
2. Nas configurações do celular, pesquisar por **Texto para voz** ou **Conversão de texto em voz**. O caminho varia entre fabricantes.
3. Selecionar o mecanismo de voz do Google e instalar os dados de voz em **Português (Brasil)**.
4. Testar a reprodução de voz nas configurações do Android, com volume de mídia audível.
5. Fechar completamente e reabrir o One Night.
6. Nas configurações do jogo, ativar **Narração por voz**, selecionar uma voz brasileira em Narrador PT-BR e tocar em **Testar voz**. Para voltar ao narrador embutido, escolha **Automático**.

### Se a narração não funcionar

- Se a demonstração do Android não reproduzir som, verificar o mecanismo de voz, os dados de Português (Brasil), o volume de mídia e a saída de áudio (por exemplo, Bluetooth). Reiniciar o aparelho após instalar os dados, se necessário.
- Se a demonstração do Android funcionar, mas o jogo continuar silencioso, confirmar se a narração está ativada e se uma voz brasileira aparece na configuração do jogo. Selecione **Automático** na versão 2.1.5 ou superior para usar a narração integrada. Caso o teste apresente um erro, o aplicativo exibirá uma mensagem diagnóstica.
- Se o problema persistir, informe o modelo do aparelho, a versão do Android, a versão do aplicativo e o resultado de **Testar voz** ao abrir uma [issue](https://github.com/mrghzdf/onenight/issues).

[Ajuda oficial do Android: conversão de texto em voz](https://support.google.com/accessibility/android/answer/6006983?hl=pt-BR).


## Requisitos

- Node.js 18+
- npm 9+
- Expo CLI (via `npx`)
- Android Studio (para build/execução Android local)
- EAS CLI (para build na nuvem): `npm i -g eas-cli` (opcional)

## Instalação

```bash
npm install
```

## Rodando o projeto

```bash
npm start
```

Comandos úteis:

- Android: `npm run android`
- iOS: `npm run ios`
- Web: `npm run web`

## Build

- APK (EAS cloud): `npm run build:apk`
- APK local (EAS local): `npm run build:apk:local`
- APK debug local (Gradle): `npm run build:apk:debug-local`
- AAB (Play Store): `npm run build:aab`

## Scripts principais

- `npm run gen:tracks`: gera/atualiza as trilhas em `src/audioTracks.js`
- `npm run build:apk:release-install`: script de build e instalação local de release

## Estrutura

```text
src/
  components/     # telas (Home, Settings, Play)
  constants/      # dados de papéis, textos e configurações padrão
  hooks/          # áudio, persistência e gerenciamento de voz
  utils/          # helpers de jogo, script de narração e validações
assets/           # imagens, fontes e áudios
scripts/          # scripts utilitários de build e geração
```

## Observações

- O app usa `expo-speech` com preferência por voz `pt-BR`.
- Antes de `start/android/ios/web`, as trilhas são geradas automaticamente via `pre*` scripts.
- Existe documentação complementar em `README_APK.md` e `RELEASE_CHECKLIST.md`.
