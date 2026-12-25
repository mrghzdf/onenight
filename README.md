# One Night PT-BR

> **Versão 2.1.4 em validação:** agora a opção **Automático** incorpora 42 falas do narrador Samsung masculino em Português (Brasil), sem depender da configuração do Android e sem internet. As vozes nativas continuam disponíveis para seleção manual. O link abaixo ainda corresponde ao APK público anterior; as instruções de TTS abaixo se aplicam a essa versão anterior ou a vozes nativas personalizadas.

App mobile (React Native + Expo) para conduzir partidas de **One Night Ultimate Werewolf** com narração em português do Brasil, seleção de papéis e trilha de fundo.

## Baixar para Android

[📲 Baixar o APK disponível](https://github.com/mrghzdf/onenight/raw/refs/heads/main/one-night-ptbr-release.apk)

O APK já está compilado. Para utilizá-lo, basta abrir o arquivo baixado e instalar no Android. Não é necessário baixar o código-fonte nem realizar um build. Permita a instalação pela origem utilizada apenas se confiar no arquivo e desative essa permissão após instalar.

## Configurar a voz do narrador (Android)

A narração usa o mecanismo de síntese de voz (TTS) do próprio celular. Não é necessário ativar o TalkBack.

1. Instalar ou atualizar o [serviço de reconhecimento e síntese de voz do Google](https://play.google.com/store/apps/details?id=com.google.android.tts).
2. Nas configurações do celular, pesquisar por **Texto para voz** ou **Conversão de texto em voz**. O caminho varia entre fabricantes.
3. Selecionar o mecanismo de voz do Google e instalar os dados de voz em **Português (Brasil)**.
4. Testar a reprodução de voz nas configurações do Android, com volume de mídia audível.
5. Fechar completamente e reabrir o One Night.
6. Nas configurações do jogo, ativar **Narração por voz**, selecionar **Automático** em Narrador PT-BR e tocar em **Testar voz**. Caso necessário, experimentar outra voz brasileira disponível.

### Se a narração não funcionar

- Se a demonstração do Android não reproduzir som, verificar o mecanismo de voz, os dados de Português (Brasil), o volume de mídia e a saída de áudio (por exemplo, Bluetooth). Reiniciar o aparelho após instalar os dados, se necessário.
- Se a demonstração do Android funcionar, mas o jogo continuar silencioso, confirmar se a narração está ativada e se uma voz brasileira aparece na configuração do jogo. O aplicativo atual procura vozes PT-BR; quando nenhuma está disponível, o fallback depende do idioma do dispositivo estar em Português (Brasil).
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
