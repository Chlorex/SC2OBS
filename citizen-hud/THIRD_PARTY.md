# Verwendete Komponenten

- **Star Citizen SDK 5.0.4**: Schemas werden aus dem benachbarten unveränderten SDK-Verzeichnis gelesen. Der dortige Telemetry Viewer wird als eigenständiges Programm gestartet. Es gelten dessen LICENSE, NOTICE und THIRD_PARTY_NOTICES.txt. Dieses Projekt ist unabhängig von CIG/RSI und wird von diesen weder unterstützt noch empfohlen.
- **Node.js**: separat installierte oder optional portable Laufzeit. Im eingerichteten lokalen Anwendungspaket liegen die Lizenztexte unter runtime/LICENSE-Node.txt; das Quellcode-Repository liefert keine Laufzeit mit.
- **@grpc/grpc-js, @grpc/proto-loader**: Apache-2.0; vollständige Texte in den jeweiligen node_modules-Paketverzeichnissen.
- **protobufjs, long und weitere transitive npm-Abhängigkeiten**: Versionen sind in package-lock.json fixiert; Lizenztexte bleiben in node_modules enthalten.

Windows-Systembibliotheken werden nur in der lokalen Arbeitskopie zusammen mit der dortigen Laufzeit verwendet und nicht im Quellcode-Repository abgelegt. Für eine Weitergabe eines Binärpakets sind Paketierung und sämtliche Hinweise gesondert zu prüfen.
