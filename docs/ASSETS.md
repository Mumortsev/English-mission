# Иллюстрации и аудио

- Иллюстрации терминала, Майи и Лео созданы через OpenAI ImageGen для English Mission. В приложение включены оптимизированные WebP.
- Речевые материалы созданы для курса с Kokoro-82M. Произношение кодов выходов и времени задано явно в скрипте генерации. Для регенерации используйте `scripts/generate-audio.py <model.onnx> <voices.bin>`, Python с пакетами kokoro-onnx, numpy и onnxruntime, а также FFmpeg. [Модель Apache-2.0](https://huggingface.co/hexgrad/Kokoro-82M) · [Обёртка MIT](https://github.com/thewh1teagle/kokoro-onnx)
- Пользовательские голосовые записи обрабатываются браузером в памяти вкладки. Режим распознавания отправляет звук согласно правилам выбранной браузером службы.
