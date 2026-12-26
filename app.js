"use strict";
var $ = function(id){ return document.getElementById(id); };
/* ================= اللغات ================= */
var LANGS=["ar","en","ur","fa","fr","pt","es","de","hi","zh","ru","tr"];
var I18N={
appTag:["قارئ الملفات","File Reader","فائل ریڈر","خوانندهٔ فایل","Lecteur de fichiers","Leitor de arquivos","Lector de archivos","Dateileser","फ़ाइल रीडर","文件阅读器","Читалка файлов","Dosya Okuyucu"],
tap:["اضغط في أي مكان للمتابعة","Tap anywhere to continue","جاری رکھنے کے لیے کہیں بھی ٹیپ کریں","برای ادامه هر جا ضربه بزنید","Touchez pour continuer","Toque para continuar","Toca para continuar","Tippen zum Fortfahren","जारी रखने के लिए टैप करें","点按任意处继续","Нажмите, чтобы продолжить","Devam etmek için dokunun"],
change:["تغيير الملف","Change file","فائل بدلیں","تغییر فایل","Changer de fichier","Trocar arquivo","Cambiar archivo","Datei wechseln","फ़ाइल बदलें","更换文件","Сменить файл","Dosyayı değiştir"],
clear:["حذف المحفوظ","Clear saved","محفوظ مٹائیں","پاک کردن ذخیره","Effacer l'enregistré","Limpar salvo","Borrar guardado","Gespeichertes löschen","सहेजा मिटाएँ","清除已保存","Очистить сохранённое","Kaydedileni sil"],
clearConfirm:["هل أنت متأكد؟ اضغط مرة أخرى للحذف","Sure? Tap again to clear","یقین ہے؟ دوبارہ ٹیپ کریں","مطمئنید؟ دوباره ضربه بزنید","Sûr ? Touchez encore","Tem certeza? Toque de novo","¿Seguro? Toca otra vez","Sicher? Erneut tippen","पक्का? फिर टैप करें","确定？再点一次","Уверены? Нажмите ещё раз","Emin misiniz? Tekrar dokunun"],
sub:["قم برفع ملفك، ثم اختر فتحه أو تحويله","Upload your file, then choose Open or Convert","فائل اپ لوڈ کریں، خود کھل جائے گی","فایل را بارگذاری کنید، خودش باز می‌شود","Importez un fichier, il s'ouvre tout seul","Envie um arquivo e ele abre sozinho","Sube un archivo y se abre solo","Datei hochladen, sie öffnet sich selbst","फ़ाइल अपलोड करें, वह खुद खुलेगी","上传文件，它会自动打开","Загрузите файл — он откроется сам","Dosya yükleyin, kendiliğinden açılsın"],
upload:["⬆ قم برفع ملفك","⬆ Upload your file","⬆ فائل اپ لوڈ کریں","⬆ بارگذاری فایل","⬆ Importer un fichier","⬆ Enviar arquivo","⬆ Subir archivo","⬆ Datei hochladen","⬆ फ़ाइल अपलोड करें","⬆ 上传文件","⬆ Загрузить файл","⬆ Dosya yükle"],
uploadHint:["اختر أي ملف من هاتفك","Pick any file from your phone","فون سے کوئی بھی فائل چنیں، خود کھل جائے گی","هر فایلی از گوشی انتخاب کنید، خودش باز می‌شود","Choisissez un fichier, il s'ouvre tout seul","Escolha um arquivo e ele abre sozinho","Elige un archivo y se abre solo","Datei wählen, sie öffnet sich selbst","फ़ोन से कोई फ़ाइल चुनें, वह खुद खुलेगी","从手机选择任意文件，它会自动打开","Выберите файл — он откроется сам","Telefondan dosya seçin, kendiliğinden açılsın"],

choiceTitle:["ماذا تريد أن تفعل بالملف؟","What do you want to do with the file?","فائل کے ساتھ کیا کرنا چاہتے ہیں؟","با فایل چه می‌خواهید بکنید؟","Que voulez-vous faire du fichier ?","O que você quer fazer com o arquivo?","¿Qué quieres hacer con el archivo?","Was möchtest du mit der Datei tun?","फ़ाइल के साथ क्या करना चाहते हैं?","您想如何处理此文件？","Что вы хотите сделать с файлом?","Dosyayla ne yapmak istersiniz?"],
openFileBtn:["📖 فتح الملف","📖 Open file","📖 فائل کھولیں","📖 باز کردن فایل","📖 Ouvrir le fichier","📖 Abrir arquivo","📖 Abrir archivo","📖 Datei öffnen","📖 फ़ाइल खोलें","📖 打开文件","📖 Открыть файл","📖 Dosyayı aç"],
convertFileBtn:["🔄 تحويل الملف","🔄 Convert file","🔄 فائل تبدیل کریں","🔄 تبدیل فایل","🔄 Convertir le fichier","🔄 Converter arquivo","🔄 Convertir archivo","🔄 Datei konvertieren","🔄 फ़ाइल बदलें","🔄 转换文件","🔄 Конвертировать файл","🔄 Dosyayı dönüştür"],
cancel:["إلغاء","Cancel","منسوخ کریں","لغو","Annuler","Cancelar","Cancelar","Abbrechen","रद्द करें","取消","Отмена","İptal"],
back:["↩ العودة إلى الملف المفتوح","↩ Back to open file","↩ کھلی فائل پر واپس","↩ بازگشت به فایل باز","↩ Retour au fichier ouvert","↩ Voltar ao arquivo aberto","↩ Volver al archivo abierto","↩ Zurück zur offenen Datei","↩ खुली फ़ाइल पर वापस","↩ 返回已打开文件","↩ Назад к открытому файлу","↩ Açık dosyaya dön"],
privacy:["🔒 تُفتح ملفاتك على هاتفك فقط، ولا تُرفع إلى أي مكان. وسيُفتح آخر ملف تلقائيًا في كل مرة.","🔒 Your files open only on your phone and are never uploaded. Your last file reopens automatically.","🔒 آپ کی فائلیں صرف فون پر کھلتی ہیں، کہیں اپ لوڈ نہیں ہوتیں۔ آخری فائل خود کھل جائے گی۔","🔒 فایل‌ها فقط روی گوشی شما باز می‌شوند و جایی بارگذاری نمی‌شوند. آخرین فایل خودکار باز می‌شود.","🔒 Vos fichiers s'ouvrent uniquement sur votre téléphone, sans envoi. Le dernier fichier se rouvre automatiquement.","🔒 Seus arquivos abrem só no seu celular, sem upload. O último arquivo reabre sozinho.","🔒 Tus archivos se abren solo en tu teléfono, sin subirlos. El último se reabre solo.","🔒 Dateien öffnen nur auf deinem Handy, kein Upload. Die letzte Datei öffnet sich automatisch.","🔒 आपकी फ़ाइलें केवल फ़ोन पर खुलती हैं, अपलोड नहीं होतीं। आखिरी फ़ाइल खुद खुलेगी।","🔒 文件只在您的手机上打开，不会上传。上次的文件会自动重新打开。","🔒 Файлы открываются только на телефоне и никуда не загружаются. Последний файл откроется сам.","🔒 Dosyalarınız yalnızca telefonunuzda açılır, yüklenmez. Son dosya kendiliğinden açılır."],
install:["⬇ تثبيت تطبيق ABM file reader","⬇ Install ABM file reader app","⬇ ABM file reader ایپ انسٹال کریں","⬇ نصب برنامه ABM file reader","⬇ Installer l'app ABM file reader","⬇ Instalar app ABM file reader","⬇ Instalar app ABM file reader","⬇ ABM file reader-App installieren","⬇ ABM file reader ऐप इंस्टॉल करें","⬇ 安装 ABM file reader 应用","⬇ Установить приложение ABM file reader","⬇ ABM file reader uygulamasını kur"],
recent:["🕘 الملفات الأخيرة","🕘 Recent files","🕘 حالیہ فائلیں","🕘 فایل‌های اخیر","🕘 Fichiers récents","🕘 Arquivos recentes","🕘 Archivos recientes","🕘 Letzte Dateien","🕘 हाल की फ़ाइलें","🕘 最近文件","🕘 Недавние файлы","🕘 Son dosyalar"],
removeRecent:["إزالة من الملفات الأخيرة","Remove from recent files","حالیہ فائلوں سے ہٹائیں","حذف از فایل‌های اخیر","Retirer des fichiers récents","Remover dos arquivos recentes","Quitar de archivos recientes","Aus letzten Dateien entfernen","हाल की फ़ाइलों से हटाएँ","从最近文件中移除","Убрать из недавних файлов","Son dosyalardan kaldır"],
rate:["⭐ قيّم التطبيق","⭐ Rate the app","⭐ ایپ کی درجہ بندی کریں","⭐ به برنامه امتیاز دهید","⭐ Noter l'app","⭐ Avaliar o app","⭐ Valorar la app","⭐ App bewerten","⭐ ऐप को रेट करें","⭐ 为应用评分","⭐ Оценить приложение","⭐ Uygulamayı değerlendir"],
rateSoon:["⭐ سيُفتح التقييم على Google Play فور نشر ABM file reader هناك.","⭐ Rating will open on Google Play as soon as ABM file reader is published there.","⭐ ABM file reader کے Google Play پر آتے ہی درجہ بندی کھل جائے گی۔","⭐ امتیازدهی به‌محض انتشار ABM file reader در Google Play باز می‌شود.","⭐ La notation s'ouvrira sur Google Play dès la publication d'ABM file reader.","⭐ A avaliação abrirá no Google Play assim que o ABM file reader for publicado.","⭐ La valoración se abrirá en Google Play cuando ABM file reader se publique.","⭐ Die Bewertung öffnet sich in Google Play, sobald ABM file reader dort veröffentlicht ist.","⭐ ABM file reader के Google Play पर प्रकाशित होते ही रेटिंग खुल जाएगी।","⭐ ABM file reader 在 Google Play 发布后即可评分。","⭐ Оценка откроется в Google Play сразу после публикации ABM file reader.","⭐ ABM file reader Google Play'de yayınlanır yayınlanmaz değerlendirme açılacak."],
convertTitle:["🔄 تحويل صيغة الملف","🔄 Convert file format","🔄 فائل فارمیٹ تبدیل کریں","🔄 تبدیل قالب فایل","🔄 Convertir le format","🔄 Converter formato","🔄 Convertir formato","🔄 Dateiformat konvertieren","🔄 फ़ाइल प्रारूप बदलें","🔄 转换文件格式","🔄 Конвертировать формат","🔄 Dosya biçimini dönüştür"],
convertHint:["حوّل PDF إلى Word والعكس، وصيغًا أخرى كثيرة — كل ذلك على هاتفك دون رفع إلى أي مكان.","Convert PDF to Word and back, plus many other formats — all on your phone, nothing uploaded.","PDF کو Word میں اور واپس تبدیل کریں، اور کئی فارمیٹس — سب فون پر، کچھ اپ لوڈ نہیں ہوتا۔","PDF را به Word و برعکس تبدیل کنید و قالب‌های زیاد دیگر — همه روی گوشی، بدون بارگذاری.","Convertissez PDF en Word et inversement, et bien d'autres formats — tout sur votre téléphone, sans envoi.","Converta PDF para Word e vice-versa, e muitos outros formatos — tudo no celular, sem upload.","Convierte PDF a Word y viceversa, y muchos formatos más — todo en tu teléfono, sin subir nada.","PDF zu Word und zurück konvertieren, plus viele Formate — alles auf dem Handy, kein Upload.","PDF को Word में और वापस बदलें, और कई प्रारूप — सब फ़ोन पर, कुछ अपलोड नहीं।","将 PDF 转为 Word 及反之，还有许多格式 — 全部在手机上完成，不上传。","Конвертируйте PDF в Word и обратно и многие другие форматы — всё на телефоне, без загрузки.","PDF'yi Word'e ve geri dönüştürün, ayrıca birçok biçim — hepsi telefonda, yükleme yok."],
convPick:["📂 اختر ملفًا للتحويل","📂 Pick a file to convert","📂 تبدیل کے لیے فائل چنیں","📂 فایلی برای تبدیل انتخاب کنید","📂 Choisir un fichier à convertir","📂 Escolher arquivo para converter","📂 Elegir archivo para convertir","📂 Datei zum Konvertieren wählen","📂 बदलने के लिए फ़ाइल चुनें","📂 选择要转换的文件","📂 Выбрать файл для конвертации","📂 Dönüştürülecek dosyayı seç"],
convFrom:["من","From","سے","از","De","De","De","Von","से","从","Из","Kaynak"],
convTo:["إلى","To","میں","به","Vers","Para","A","Zu","में","到","В","Hedef"],
convert:["🔄 حوّل","🔄 Convert","🔄 تبدیل کریں","🔄 تبدیل کن","🔄 Convertir","🔄 Converter","🔄 Convertir","🔄 Konvertieren","🔄 बदलें","🔄 转换","🔄 Конвертировать","🔄 Dönüştür"],
converting:["جارٍ التحويل من {from} إلى {to}…","Converting {from} to {to}…","{from} سے {to} میں تبدیل ہو رہا ہے…","در حال تبدیل {from} به {to}…","Conversion de {from} vers {to}…","Convertendo {from} para {to}…","Convirtiendo {from} a {to}…","{from} wird zu {to} konvertiert…","{from} से {to} में बदल रहा है…","正在将 {from} 转为 {to}…","Конвертирую {from} в {to}…","{from} {to} biçimine dönüştürülüyor…"],
converted:["✅ اكتمل التحويل. اضغط «تحميل» لحفظ الملف.","✅ Done! Tap download to save the file.","✅ ہو گیا! فائل محفوظ کرنے کے لیے ڈاؤن لوڈ دبائیں۔","✅ تمام شد! برای ذخیره فایل دانلود را بزنید.","✅ Terminé ! Touchez télécharger pour enregistrer.","✅ Pronto! Toque em baixar para salvar.","✅ ¡Listo! Toca descargar para guardar.","✅ Fertig! Tippe auf Herunterladen zum Speichern.","✅ हो गया! फ़ाइल सहेजने के लिए डाउनलोड दबाएँ।","✅ 完成！点按下载保存文件。","✅ Готово! Нажмите «Скачать», чтобы сохранить файл.","✅ Bitti! Dosyayı kaydetmek için indirmeye dokunun."],
convDownload:["⬇ تحميل الملف المحوّل","⬇ Download converted file","⬇ تبدیل شدہ فائل ڈاؤن لوڈ کریں","⬇ دانلود فایل تبدیل‌شده","⬇ Télécharger le fichier converti","⬇ Baixar arquivo convertido","⬇ Descargar archivo convertido","⬇ Konvertierte Datei herunterladen","⬇ बदली हुई फ़ाइल डाउनलोड करें","⬇ 下载转换后的文件","⬇ Скачать конвертированный файл","⬇ Dönüştürülen dosyayı indir"],
convFail:["تعذّر تحويل هذا الملف. تأكد من صحة صيغته وأنه غير تالف أو محمي بكلمة مرور.","I couldn't convert this file. Check its format and that it isn't damaged or password-protected.","یہ فائل تبدیل نہیں ہو سکی۔ فارمیٹ چیک کریں اور یہ کہ خراب یا پاس ورڈ سے محفوظ نہ ہو۔","نتوانستم این فایل را تبدیل کنم. قالبش را بررسی کنید و مطمئن شوید خراب یا رمزدار نیست.","Impossible de convertir ce fichier. Vérifiez son format et qu'il n'est pas endommagé ou protégé.","Não consegui converter este arquivo. Confira o formato e se não está danificado ou protegido.","No pude convertir este archivo. Revisa su formato y que no esté dañado o protegido.","Datei konnte nicht konvertiert werden. Prüfe Format und ob sie beschädigt oder passwortgeschützt ist.","यह फ़ाइल नहीं बदल सका। प्रारूप देखें और यह कि खराब या पासवर्ड-संरक्षित न हो।","无法转换此文件。请检查格式，并确认它未损坏或受密码保护。","Не удалось конвертировать файл. Проверьте формат и что он не повреждён и не защищён паролем.","Bu dosya dönüştürülemedi. Biçimini ve bozuk ya da parola korumalı olmadığını kontrol edin."],
convPdfNoText:["لا يحتوي ملف PDF هذا على نص قابل للقراءة (قد يكون صورًا ممسوحة ضوئيًا)، لذا تعذّر تحويله إلى Word.","This PDF has no readable text (it may be scanned images), so I couldn't convert it to Word.","اس PDF میں پڑھنے کے قابل متن نہیں ہے (اسکین شدہ تصاویر ہو سکتی ہیں)، اس لیے Word میں تبدیل نہیں ہو سکی۔","این PDF متن خوانایی ندارد (شاید تصاویر اسکن‌شده باشد)، پس نتوانستم به Word تبدیل کنم.","Ce PDF n'a pas de texte lisible (peut-être des images scannées), conversion en Word impossible.","Este PDF não tem texto legível (pode ser imagens escaneadas), não consegui converter para Word.","Este PDF no tiene texto legible (pueden ser imágenes escaneadas), no pude convertirlo a Word.","Dieses PDF hat keinen lesbaren Text (evtl. gescannte Bilder), Konvertierung zu Word nicht möglich.","इस PDF में पढ़ने योग्य पाठ नहीं है (स्कैन की गई छवियाँ हो सकती हैं), Word में नहीं बदल सका।","此 PDF 没有可读文本（可能是扫描图片），无法转换为 Word。","В этом PDF нет читаемого текста (возможно, сканированные изображения), конвертировать в Word не удалось.","Bu PDF'de okunabilir metin yok (taranmış görüntüler olabilir), Word'e dönüştürülemedi."],
searchPh:["ابحث داخل الملف…","Search inside the file…","فائل کے اندر تلاش کریں…","جستجو در فایل…","Rechercher dans le fichier…","Buscar no arquivo…","Buscar en el archivo…","In der Datei suchen…","फ़ाइल में खोजें…","在文件中搜索…","Поиск в файле…","Dosya içinde ara…"],
search:["بحث","Search","تلاش","جستجو","Rechercher","Buscar","Buscar","Suchen","खोजें","搜索","Поиск","Ara"],
prev:["النتيجة السابقة","Previous result","پچھلا نتیجہ","نتیجهٔ قبلی","Résultat précédent","Resultado anterior","Resultado anterior","Vorheriges Ergebnis","पिछला परिणाम","上一个结果","Предыдущий результат","Önceki sonuç"],
next:["النتيجة التالية","Next result","اگلا نتیجہ","نتیجهٔ بعدی","Résultat suivant","Próximo resultado","Resultado siguiente","Nächstes Ergebnis","अगला परिणाम","下一个结果","Следующий результат","Sonraki sonuç"],
fontMinus:["تصغير الخط","Smaller text","متن چھوٹا کریں","کوچک‌تر کردن متن","Texte plus petit","Texto menor","Texto más pequeño","Text kleiner","पाठ छोटा करें","减小字号","Уменьшить текст","Yazıyı küçült"],
fontPlus:["تكبير الخط","Bigger text","متن بڑا کریں","بزرگ‌تر کردن متن","Texte plus grand","Texto maior","Texto más grande","Text größer","पाठ बड़ा करें","增大字号","Увеличить текст","Yazıyı büyüt"],
top:["⬆ البداية","⬆ Top","⬆ اوپر","⬆ بالا","⬆ Début","⬆ Início","⬆ Inicio","⬆ Anfang","⬆ ऊपर","⬆ 顶部","⬆ Начало","⬆ Baş"],
bottom:["⬇ النهاية","⬇ Bottom","⬇ نیچے","⬇ پایین","⬇ Fin","⬇ Fim","⬇ Final","⬇ Ende","⬇ नीचे","⬇ 底部","⬇ Конец","⬇ Son"],
bytes:["بايت","bytes","بائٹس","بایت","octets","bytes","bytes","Bytes","बाइट","字节","байт","bayt"],
saveFail:["فُتح الملف، لكن تعذّر حفظه ليُفتح تلقائيًا في المرة التالية (قد يكون كبيرًا).","File opened, but I couldn't save it to reopen next time (it may be large).","فائل کھل گئی، مگر اگلی بار کے لیے محفوظ نہیں ہو سکی (بڑی ہو سکتی ہے)۔","فایل باز شد، اما برای دفعهٔ بعد ذخیره نشد (شاید بزرگ است).","Fichier ouvert, mais impossible de l'enregistrer pour la prochaine fois (peut-être trop grand).","Arquivo aberto, mas não consegui salvá-lo para a próxima vez (pode ser grande).","Archivo abierto, pero no pude guardarlo para la próxima vez (puede ser grande).","Datei geöffnet, aber nicht fürs nächste Mal gespeichert (vielleicht zu groß).","फ़ाइल खुली, पर अगली बार के लिए सहेज नहीं सका (बड़ी हो सकती है)।","文件已打开，但无法保存以便下次打开（可能太大）。","Файл открыт, но не удалось сохранить его на следующий раз (возможно, большой).","Dosya açıldı ama sonraki sefer için kaydedilemedi (büyük olabilir)."],
fileContent:["محتوى الملف","File content","فائل کا مواد","محتوای فایل","Contenu du fichier","Conteúdo do arquivo","Contenido del archivo","Dateiinhalt","फ़ाइल सामग्री","文件内容","Содержимое файла","Dosya içeriği"],
missingHtml:["يشير هذا الملف إلى صور أو وسائط غير موجودة معه. لعرضها، اختر ملف ZIP الذي يحتوي على المحادثة ووسائطها.","This file points to images/media not included with it. To see them, pick the ZIP containing the chat and its media.","یہ فائل ایسی تصاویر/میڈیا کی طرف اشارہ کرتی ہے جو ساتھ نہیں ہیں۔ انہیں دیکھنے کے لیے چیٹ اور میڈیا والی ZIP چنیں۔","این فایل به تصاویر/رسانه‌هایی اشاره می‌کند که همراهش نیستند. برای دیدنشان ZIP شامل گفتگو و رسانه‌ها را انتخاب کنید.","Ce fichier renvoie à des images/médias absents. Pour les voir, choisissez le ZIP contenant la conversation et ses médias.","Este arquivo aponta para imagens/mídia ausentes. Para vê-las, escolha o ZIP com a conversa e sua mídia.","Este archivo apunta a imágenes/medios ausentes. Para verlos, elige el ZIP con el chat y sus medios.","Diese Datei verweist auf fehlende Bilder/Medien. Wähle die ZIP mit Chat und Medien, um sie zu sehen.","यह फ़ाइल उन छवियों/मीडिया की ओर इशारा करती है जो साथ नहीं हैं। उन्हें देखने के लिए चैट और मीडिया वाली ZIP चुनें।","此文件引用了未包含的图片/媒体。要查看它们，请选择包含聊天和媒体的 ZIP。","Файл ссылается на отсутствующие изображения/медиа. Чтобы увидеть их, выберите ZIP с чатом и медиа.","Bu dosya yanında olmayan görsel/medyalara işaret ediyor. Görmek için sohbet ve medyayı içeren ZIP'i seçin."],
missingCount:["تعذّر العثور على {n} من الصور أو ملفات الوسائط، وقد لا تظهر.","{n} image/media files were not found and may not appear.","{n} تصاویر/میڈیا فائلیں نہیں ملیں، شاید نظر نہ آئیں۔","{n} فایل تصویر/رسانه پیدا نشد و ممکن است نمایش داده نشود.","{n} images/médias introuvables, ils peuvent ne pas s'afficher.","{n} imagens/mídias não encontradas e podem não aparecer.","No se encontraron {n} imágenes/medios y pueden no aparecer.","{n} Bilder/Medien nicht gefunden, sie erscheinen evtl. nicht.","{n} छवि/मीडिया फ़ाइलें नहीं मिलीं, शायद न दिखें।","有 {n} 个图片/媒体文件未找到，可能不会显示。","Не найдено изображений/медиа: {n}, они могут не отображаться.","{n} görsel/medya bulunamadı, görünmeyebilir."],
blocked:["كما حُظر {n} من العناصر التي كانت ستُحمّل من الإنترنت، حفاظًا على خصوصية ملفك.","I also blocked {n} items that would load from the internet, to keep your file private.","میں نے انٹرنیٹ سے لوڈ ہونے والی {n} چیزیں بھی روک دیں تاکہ فائل نجی رہے۔","همچنین {n} مورد را که از اینترنت بارگذاری می‌شد مسدود کردم تا فایل خصوصی بماند.","J'ai aussi bloqué {n} éléments qui se chargeraient depuis Internet, pour garder votre fichier privé.","Também bloqueei {n} itens que carregariam da internet, para manter seu arquivo privado.","También bloqueé {n} elementos que se cargarían de internet, para mantener tu archivo privado.","Ich habe auch {n} Elemente blockiert, die aus dem Internet laden würden, damit die Datei privat bleibt.","मैंने इंटरनेट से लोड होने वाली {n} चीज़ें भी रोकीं ताकि फ़ाइल निजी रहे।","我还阻止了 {n} 个会从互联网加载的内容，以保护文件隐私。","Я также заблокировал {n} элементов из интернета, чтобы файл остался приватным.","Dosyanız gizli kalsın diye internetten yüklenecek {n} öğeyi de engelledim."],
folderEmpty:["المجلد فارغ.","The folder is empty.","فولڈر خالی ہے۔","پوشه خالی است.","Le dossier est vide.","A pasta está vazia.","La carpeta está vacía.","Der Ordner ist leer.","फ़ोल्डर खाली है।","文件夹为空。","Папка пуста.","Klasör boş."],
folder:["مجلد","Folder","فولڈر","پوشه","Dossier","Pasta","Carpeta","Ordner","फ़ोल्डर","文件夹","Папка","Klasör"],
openingChat:["جارٍ فتح المحادثة…","Opening the chat…","چیٹ کھل رہی ہے…","در حال باز کردن گفتگو…","Ouverture de la conversation…","Abrindo a conversa…","Abriendo el chat…","Chat wird geöffnet…","चैट खुल रही है…","正在打开聊天…","Открываю чат…","Sohbet açılıyor…"],
chatFail:["تعذّر قراءة ملف المحادثة.","I couldn't read the chat file.","چیٹ فائل نہیں پڑھ سکا۔","نتوانستم فایل گفتگو را بخوانم.","Impossible de lire le fichier de conversation.","Não consegui ler o arquivo da conversa.","No pude leer el archivo del chat.","Chatdatei konnte nicht gelesen werden.","चैट फ़ाइल नहीं पढ़ सका।","无法读取聊天文件。","Не удалось прочитать файл чата.","Sohbet dosyası okunamadı."],
noIndex:["لا يوجد ملف index.html في هذا المجلد. اختر ملفًا لفتحه:","No index.html in this folder. Pick a file to open:","اس فولڈر میں index.html نہیں ہے۔ کھولنے کے لیے فائل چنیں:","در این پوشه index.html نیست. فایلی برای باز کردن انتخاب کنید:","Aucun index.html dans ce dossier. Choisissez un fichier :","Não há index.html nesta pasta. Escolha um arquivo:","No hay index.html en esta carpeta. Elige un archivo:","Kein index.html in diesem Ordner. Datei wählen:","इस फ़ोल्डर में index.html नहीं है। खोलने के लिए फ़ाइल चुनें:","此文件夹中没有 index.html。请选择要打开的文件：","В этой папке нет index.html. Выберите файл:","Bu klasörde index.html yok. Açılacak dosyayı seçin:"],
docEmpty:["المستند فارغ.","The document is empty.","دستاویز خالی ہے۔","سند خالی است.","Le document est vide.","O documento está vazio.","El documento está vacío.","Das Dokument ist leer.","दस्तावेज़ खाली है।","文档为空。","Документ пуст.","Belge boş."],
sheet:["ورقة","Sheet","شیٹ","برگه","Feuille","Planilha","Hoja","Blatt","शीट","工作表","Лист","Sayfa"],
yes:["نعم","Yes","ہاں","بله","Oui","Sim","Sí","Ja","हाँ","是","Да","Evet"],
no:["لا","No","نہیں","نه","Non","Não","No","Nein","नहीं","否","Нет","Hayır"],
slide:["شريحة {n}","Slide {n}","سلائیڈ {n}","اسلاید {n}","Diapositive {n}","Slide {n}","Diapositiva {n}","Folie {n}","स्लाइड {n}","幻灯片 {n}","Слайд {n}","Slayt {n}"],
messages:["{n} رسالة","{n} messages","{n} پیغامات","{n} پیام","{n} messages","{n} mensagens","{n} mensajes","{n} Nachrichten","{n} संदेश","{n} 条消息","Сообщений: {n}","{n} mesaj"],
media:["{n} وسائط","{n} media","{n} میڈیا","{n} رسانه","{n} médias","{n} mídias","{n} medios","{n} Medien","{n} मीडिया","{n} 个媒体","Медиа: {n}","{n} medya"],
mediaMissing:["📎 الوسائط غير موجودة في الملف","📎 Media not in the file","📎 میڈیا فائل میں نہیں ہے","📎 رسانه در فایل نیست","📎 Média absent du fichier","📎 Mídia ausente no arquivo","📎 Medio ausente en el archivo","📎 Medien nicht in der Datei","📎 मीडिया फ़ाइल में नहीं है","📎 文件中没有此媒体","📎 Медиа нет в файле","📎 Medya dosyada yok"],
mediaNotInZip:["هذا الملف غير موجود داخل ملف ZIP","This file is not inside the ZIP","یہ فائل ZIP کے اندر نہیں ہے","این فایل داخل ZIP نیست","Ce fichier n'est pas dans le ZIP","Este arquivo não está no ZIP","Este archivo no está en el ZIP","Diese Datei ist nicht in der ZIP","यह फ़ाइल ZIP के अंदर नहीं है","此文件不在 ZIP 中","Этого файла нет в ZIP","Bu dosya ZIP içinde yok"],
mediaExtractFail:["تعذّر استخراج هذا الملف","I couldn't extract this file","یہ فائل نہیں نکال سکا","نتوانستم این فایل را استخراج کنم","Impossible d'extraire ce fichier","Não consegui extrair este arquivo","No pude extraer este archivo","Datei konnte nicht entpackt werden","यह फ़ाइल नहीं निकाल सका","无法解压此文件","Не удалось извлечь файл","Bu dosya çıkarılamadı"],
chat:["المحادثة","Chat","چیٹ","گفتگو","Conversation","Conversa","Chat","Chat","चैट","聊天","Чат","Sohbet"],
unpackChat:["جارٍ فك المحادثة ووسائطها…","Unpacking the chat and its media…","چیٹ اور میڈیا کھل رہے ہیں…","در حال باز کردن گفتگو و رسانه‌ها…","Décompression de la conversation et de ses médias…","Descompactando a conversa e sua mídia…","Descomprimiendo el chat y sus medios…","Chat und Medien werden entpackt…","चैट और मीडिया खुल रहे हैं…","正在解压聊天和媒体…","Распаковываю чат и медиа…","Sohbet ve medya çıkarılıyor…"],
unpackZip:["جارٍ فك الملف المضغوط…","Unpacking the ZIP…","ZIP کھل رہی ہے…","در حال باز کردن ZIP…","Décompression du ZIP…","Descompactando o ZIP…","Descomprimiendo el ZIP…","ZIP wird entpackt…","ZIP खुल रही है…","正在解压 ZIP…","Распаковываю ZIP…","ZIP çıkarılıyor…"],
zipContains:["يحتوي الملف المضغوط على {n} ملفًا. اضغط على أي ملف لفتحه:","The ZIP contains {n} files. Tap any file to open it:","ZIP میں {n} فائلیں ہیں۔ کھولنے کے لیے کسی فائل پر ٹیپ کریں:","ZIP شامل {n} فایل است. برای باز کردن روی هر فایل ضربه بزنید:","Le ZIP contient {n} fichiers. Touchez un fichier pour l'ouvrir :","O ZIP contém {n} arquivos. Toque em um para abrir:","El ZIP contiene {n} archivos. Toca uno para abrirlo:","Die ZIP enthält {n} Dateien. Tippe auf eine Datei:","ZIP में {n} फ़ाइलें हैं। खोलने के लिए किसी फ़ाइल पर टैप करें:","ZIP 中有 {n} 个文件。点按任意文件打开：","В ZIP файлов: {n}. Нажмите на файл, чтобы открыть:","ZIP {n} dosya içeriyor. Açmak için bir dosyaya dokunun:"],
unpacking:["جارٍ فك {name}…","Unpacking {name}…","{name} کھل رہی ہے…","در حال باز کردن {name}…","Décompression de {name}…","Descompactando {name}…","Descomprimiendo {name}…","{name} wird entpackt…","{name} खुल रही है…","正在解压 {name}…","Распаковываю {name}…","{name} çıkarılıyor…"],
unpackFail:["تعذّر استخراج هذا الملف من الملف المضغوط.","I couldn't extract this file from the ZIP.","یہ فائل ZIP سے نہیں نکال سکا۔","نتوانستم این فایل را از ZIP استخراج کنم.","Impossible d'extraire ce fichier du ZIP.","Não consegui extrair este arquivo do ZIP.","No pude extraer este archivo del ZIP.","Datei konnte nicht aus der ZIP entpackt werden.","यह फ़ाइल ZIP से नहीं निकाल सका।","无法从 ZIP 中解压此文件。","Не удалось извлечь файл из ZIP.","Bu dosya ZIP'ten çıkarılamadı."],
unsupported:["لا يمكن قراءة هذه الصيغة (.{ext}) داخل التطبيق.","I can't read this format (.{ext}) inside the app.","میں یہ فارمیٹ (.{ext}) ایپ کے اندر نہیں پڑھ سکتا۔","این قالب (.{ext}) را داخل برنامه نمی‌توانم بخوانم.","Je ne peux pas lire ce format (.{ext}) dans l'app.","Não consigo ler este formato (.{ext}) no app.","No puedo leer este formato (.{ext}) en la app.","Dieses Format (.{ext}) kann ich in der App nicht lesen.","मैं यह प्रारूप (.{ext}) ऐप में नहीं पढ़ सकता।","我无法在应用内读取此格式 (.{ext})。","Я не могу прочитать этот формат (.{ext}) в приложении.","Bu biçimi (.{ext}) uygulama içinde okuyamıyorum."],
fileSize:["حجم الملف: {size}","File size: {size}","فائل کا سائز: {size}","حجم فایل: {size}","Taille du fichier : {size}","Tamanho do arquivo: {size}","Tamaño del archivo: {size}","Dateigröße: {size}","फ़ाइल आकार: {size}","文件大小：{size}","Размер файла: {size}","Dosya boyutu: {size}"],
downloadHint:["يمكنك تحميله وفتحه بالتطبيق المخصص له على هاتفك.","You can download it and open it with its dedicated app on your phone.","آپ اسے ڈاؤن لوڈ کر کے فون کی مخصوص ایپ سے کھول سکتے ہیں۔","می‌توانید آن را دانلود کنید و با برنامهٔ مخصوصش در گوشی باز کنید.","Vous pouvez le télécharger et l'ouvrir avec son app dédiée.","Você pode baixá-lo e abri-lo no app próprio no celular.","Puedes descargarlo y abrirlo con su app en el teléfono.","Du kannst sie herunterladen und mit der passenden App öffnen.","आप इसे डाउनलोड करके फ़ोन के संबंधित ऐप से खोल सकते हैं।","您可以下载它并用手机上的专用应用打开。","Можно скачать и открыть в специальном приложении на телефоне.","İndirip telefonunuzdaki ilgili uygulamayla açabilirsiniz."],
downloadFile:["⬇ تحميل الملف","⬇ Download file","⬇ فائل ڈاؤن لوڈ کریں","⬇ دانلود فایل","⬇ Télécharger le fichier","⬇ Baixar arquivo","⬇ Descargar archivo","⬇ Datei herunterladen","⬇ फ़ाइल डाउनलोड करें","⬇ 下载文件","⬇ Скачать файл","⬇ Dosyayı indir"],
opening:["جارٍ فتح {name}…","Opening {name}…","{name} کھل رہی ہے…","در حال باز کردن {name}…","Ouverture de {name}…","Abrindo {name}…","Abriendo {name}…","{name} wird geöffnet…","{name} खुल रही है…","正在打开 {name}…","Открываю {name}…","{name} açılıyor…"],
openFail:["حدثت مشكلة أثناء فتح الملف.","Something went wrong opening the file.","فائل کھولتے ہوئے مسئلہ ہوا۔","هنگام باز کردن فایل مشکلی پیش آمد.","Un problème est survenu à l'ouverture du fichier.","Algo deu errado ao abrir o arquivo.","Algo salió mal al abrir el archivo.","Beim Öffnen der Datei ist ein Problem aufgetreten.","फ़ाइल खोलते समय समस्या हुई।","打开文件时出错。","При открытии файла возникла проблема.","Dosya açılırken sorun oluştu."],
readFail:["تعذّر قراءة هذا الملف؛ فقد يكون تالفًا أو مختلفًا عن امتداده.","I couldn't read this file; it may be damaged or different from its extension.","یہ فائل نہیں پڑھ سکا؛ خراب ہو سکتی ہے یا توسیع سے مختلف ہو سکتی ہے۔","نتوانستم این فایل را بخوانم؛ شاید خراب است یا با پسوندش فرق دارد.","Impossible de lire ce fichier ; il est peut-être endommagé ou différent de son extension.","Não consegui ler este arquivo; pode estar danificado ou diferente da extensão.","No pude leer este archivo; puede estar dañado o ser distinto de su extensión.","Datei konnte nicht gelesen werden; sie ist evtl. beschädigt oder anders als ihre Endung.","यह फ़ाइल नहीं पढ़ सका; खराब हो सकती है या विस्तार से अलग हो सकती है।","无法读取此文件；它可能已损坏或与扩展名不符。","Не удалось прочитать файл; он может быть повреждён или не соответствовать расширению.","Bu dosya okunamadı; bozuk olabilir veya uzantısından farklı olabilir."],
resultOf:["نتيجة {i} من {n}","Result {i} of {n}","نتیجہ {i} از {n}","نتیجهٔ {i} از {n}","Résultat {i} sur {n}","Resultado {i} de {n}","Resultado {i} de {n}","Ergebnis {i} von {n}","परिणाम {i} / {n}","第 {i} 个结果，共 {n} 个","Результат {i} из {n}","Sonuç {i} / {n}"],
typeWord:["اكتب أولًا كلمة للبحث عنها.","Type a word to search for first.","پہلے تلاش کے لیے لفظ لکھیں۔","اول کلمه‌ای برای جستجو بنویسید.","Écrivez d'abord un mot à rechercher.","Digite primeiro uma palavra para buscar.","Escribe primero una palabra para buscar.","Gib zuerst ein Suchwort ein.","पहले खोजने के लिए शब्द लिखें।","请先输入要搜索的词。","Сначала введите слово для поиска.","Önce aranacak kelimeyi yazın."],
searchUnavailable:["البحث في النص غير متاح لهذا النوع من الملفات.","Text search isn't available for this file type.","اس قسم کی فائل میں متن تلاش دستیاب نہیں ہے۔","جستجوی متن برای این نوع فایل در دسترس نیست.","La recherche de texte n'est pas disponible pour ce type de fichier.","A busca de texto não está disponível para este tipo de arquivo.","La búsqueda de texto no está disponible para este tipo de archivo.","Textsuche ist für diesen Dateityp nicht verfügbar.","इस फ़ाइल प्रकार में पाठ खोज उपलब्ध नहीं है।","此文件类型不支持文本搜索。","Поиск по тексту недоступен для этого типа файлов.","Bu dosya türünde metin arama yok."],
notFound:["لم يتم العثور على «{q}» في الملف.","Couldn't find “{q}” in the file.","فائل میں «{q}» نہیں ملا۔","«{q}» در فایل پیدا نشد.","« {q} » introuvable dans le fichier.","Não encontrei “{q}” no arquivo.","No encontré «{q}» en el archivo.","„{q}“ wurde in der Datei nicht gefunden.","फ़ाइल में «{q}» नहीं मिला।","在文件中找不到“{q}”。","«{q}» не найдено в файле.","Dosyada «{q}» bulunamadı."],
pdfLoading:["جارٍ تجهيز صفحات PDF…","Preparing PDF pages…","PDF صفحات تیار ہو رہے ہیں…","در حال آماده‌سازی صفحات PDF…","Préparation des pages PDF…","Preparando páginas do PDF…","Preparando páginas del PDF…","PDF-Seiten werden vorbereitet…","PDF पृष्ठ तैयार हो रहे हैं…","正在准备 PDF 页面…","Подготовка страниц PDF…","PDF sayfaları hazırlanıyor…"],
pdfPages:["عدد الصفحات: {n}","Pages: {n}","صفحات: {n}","تعداد صفحات: {n}","Pages : {n}","Páginas: {n}","Páginas: {n}","Seiten: {n}","पृष्ठ: {n}","页数：{n}","Страниц: {n}","Sayfa sayısı: {n}"],
pdfPageOf:["صفحة {i} من {n}","Page {i} of {n}","صفحہ {i} از {n}","صفحهٔ {i} از {n}","Page {i} sur {n}","Página {i} de {n}","Página {i} de {n}","Seite {i} von {n}","पृष्ठ {i} / {n}","第 {i} 页，共 {n} 页","Страница {i} из {n}","Sayfa {i} / {n}"],
fullscreen:["ملء الشاشة","Full screen","فل اسکرین","تمام صفحه","Plein écran","Tela cheia","Pantalla completa","Vollbild","फ़ुल स्क्रीन","全屏","На весь экран","Tam ekran"],
exitFullscreen:["إنهاء ملء الشاشة","Exit full screen","فل اسکرین بند کریں","خروج از تمام صفحه","Quitter le plein écran","Sair da tela cheia","Salir de pantalla completa","Vollbild beenden","फ़ुल स्क्रीन बंद करें","退出全屏","Выйти из полноэкранного режима","Tam ekrandan çık"],
edit:["تعديل","Edit","ترمیم","ویرایش","Modifier","Editar","Editar","Bearbeiten","संपादित करें","编辑","Изменить","Düzenle"],
editReplace:["✏️ تغيير كلمة","Change a word","لفظ بدلیں","تغییر کلمه","Changer un mot","Trocar palavra","Cambiar palabra","Wort ändern","शब्द बदलें","改词","Заменить слово","Kelime değiştir"],
editAdd:["➕ إضافة نص","➕ Add text","➕ متن شامل کریں","➕ افزودن متن","➕ Ajouter du texte","➕ Adicionar texto","➕ Añadir texto","➕ Text hinzufügen","➕ पाठ जोड़ें","➕ 添加文字","➕ Добавить текст","➕ Metin ekle"],
editErase:["🧽 مسح","🧽 Erase","🧽 مٹائیں","🧽 پاک کردن","🧽 Effacer","🧽 Apagar","🧽 Borrar","🧽 Löschen","🧽 मिटाएँ","🧽 擦除","🧽 Стереть","🧽 Sil"],
editUndo:["↩ تراجع","↩ Undo","↩ واپس","↩ واگرد","↩ Annuler","↩ Desfazer","↩ Deshacer","↩ Rückgängig","↩ पूर्ववत","↩ 撤销","↩ Отменить","↩ Geri al"],
editSave:["💾 حفظ","💾 Save","💾 محفوظ کریں","💾 ذخیره","💾 Enregistrer","💾 Salvar","💾 Guardar","💾 Speichern","💾 सहेजें","💾 保存","💾 Сохранить","💾 Kaydet"],
editClose:["✕ إغلاق","✕ Close","✕ بند کریں","✕ بستن","✕ Fermer","✕ Fechar","✕ Cerrar","✕ Schließen","✕ बंद करें","✕ 关闭","✕ Закрыть","✕ Kapat"],
editHint:["اضغط على كلمة لتغييرها أو حذفها، أو اختر «إضافة نص» ثم اضغط في أي مكان.","Tap a word to change or delete it, or choose Add text and tap anywhere.","کسی لفظ پر ٹیپ کر کے بدلیں یا حذف کریں، یا متن شامل کر کے کہیں بھی ٹیپ کریں۔","روی یک کلمه ضربه بزنید تا تغییر کند یا حذف شود، یا افزودن متن را انتخاب کنید.","Touchez un mot pour le changer ou le supprimer, ou choisissez Ajouter du texte.","Toque numa palavra para trocar ou apagar, ou escolha Adicionar texto.","Toca una palabra para cambiarla o borrarla, o elige Añadir texto.","Tippen Sie auf ein Wort, um es zu ändern oder zu löschen, oder wählen Sie Text hinzufügen.","शब्द बदलने या हटाने के लिए उस पर टैप करें, या पाठ जोड़ें चुनें।","点按词语即可修改或删除，或选择添加文字后点按任意处。","Нажмите на слово, чтобы изменить или удалить его, или выберите «Добавить текст».","Değiştirmek veya silmek için kelimeye dokunun ya da Metin ekle'yi seçin."],
editNoText:["هذا الملف صور ممسوحة ضوئيًا بلا نص قابل للضغط؛ ما زال بإمكانك إضافة نص أو المسح.","This PDF is scanned images with no tappable text; you can still add text or erase.","یہ اسکین شدہ تصاویر ہیں، متن شامل کرنا یا مٹانا ممکن ہے۔","این PDF تصویر اسکن‌شده است؛ افزودن متن یا پاک کردن ممکن است.","PDF scanné sans texte touchable ; ajout et effacement possibles.","PDF digitalizado sem texto tocável; adicionar e apagar funcionam.","PDF escaneado sin texto tocable; añadir y borrar funcionan.","Gescanntes PDF ohne antippbaren Text; Hinzufügen und Löschen gehen.","स्कैन किया PDF है; पाठ जोड़ना और मिटाना संभव है।","扫描版 PDF 没有可点按的文字；仍可添加文字或擦除。","Сканированный PDF без текста; можно добавлять и стирать.","Taranmış PDF; metin ekleme ve silme çalışır."],
editWordTitle:["تغيير الكلمة","Change the word","لفظ بدلیں","تغییر کلمه","Changer le mot","Trocar a palavra","Cambiar la palabra","Wort ändern","शब्द बदलें","改词","Заменить слово","Kelimeyi değiştir"],
editAddTitle:["النص الجديد","New text","نیا متن","متن جدید","Nouveau texte","Novo texto","Texto nuevo","Neuer Text","नया पाठ","新文字","Новый текст","Yeni metin"],
editApply:["تطبيق","Apply","لاگو کریں","اعمال","Appliquer","Aplicar","Aplicar","Anwenden","लागू करें","应用","Применить","Uygula"],
editDeleteWord:["حذف الكلمة","Delete word","لفظ حذف کریں","حذف کلمه","Supprimer le mot","Apagar palavra","Borrar palabra","Wort löschen","शब्द हटाएँ","删除词语","Удалить слово","Kelimeyi sil"],
editSaved:["تم حفظ الملف المعدّل. الملف الأصلي لم يتغير.","Edited PDF saved. The original is unchanged.","ترمیم شدہ فائل محفوظ ہو گئی۔ اصل فائل نہیں بدلی۔","PDF ویرایش‌شده ذخیره شد. فایل اصلی دست‌نخورده است.","PDF modifié enregistré. L'original est inchangé.","PDF editado salvo. O original não mudou.","PDF editado guardado. El original no cambió.","Bearbeitetes PDF gespeichert. Das Original ist unverändert.","संपादित PDF सहेजा गया। मूल फ़ाइल नहीं बदली।","已保存修改后的 PDF，原文件未改动。","Изменённый PDF сохранён. Оригинал не изменён.","Düzenlenmiş PDF kaydedildi. Aslı değişmedi."],
editSaveFail:["تعذّر حفظ الملف المعدّل.","Could not save the edited PDF.","محفوظ نہیں ہو سکا۔","ذخیره نشد.","Enregistrement impossible.","Não foi possível salvar.","No se pudo guardar.","Speichern fehlgeschlagen.","सहेजा नहीं जा सका।","保存失败。","Не удалось сохранить.","Kaydedilemedi."],
mergePdf:["📑 دمج PDF","📑 Merge PDF","📑 PDF ملائیں","📑 ادغام PDF","📑 Fusionner PDF","📑 Mesclar PDF","📑 Unir PDF","📑 PDF zusammenführen","📑 PDF जोड़ें","📑 合并 PDF","📑 Объединить PDF","📑 PDF birleştir"],
mergeTitle:["📑 دمج ملفات PDF","📑 Merge PDF files","📑 PDF فائلیں ملائیں","📑 ادغام فایل‌های PDF","📑 Fusionner des PDF","📑 Mesclar PDFs","📑 Unir archivos PDF","📑 PDF-Dateien zusammenführen","📑 PDF फ़ाइलें जोड़ें","📑 合并 PDF 文件","📑 Объединить файлы PDF","📑 PDF dosyalarını birleştir"],
mergeHint:["اختر ملفين أو أكثر، ورتّبهم بالأسهم، ثم ادمجهم في ملف واحد. كل ذلك على هاتفك.","Pick two or more files, order them with the arrows, then merge into one file. All on your phone.","دو یا زیادہ فائلیں چنیں، تیروں سے ترتیب دیں، پھر ایک فائل بنائیں۔","دو فایل یا بیشتر انتخاب کنید، با فلش‌ها مرتب کنید و در یک فایل ادغام کنید.","Choisissez deux fichiers ou plus, ordonnez-les avec les flèches, puis fusionnez.","Escolha dois ou mais arquivos, ordene com as setas e mescle em um só.","Elige dos o más archivos, ordénalos con las flechas y únelos en uno.","Zwei oder mehr Dateien wählen, mit Pfeilen ordnen und zu einer zusammenführen.","दो या अधिक फ़ाइलें चुनें, तीरों से क्रम दें और एक फ़ाइल बनाएँ।","选择两个或更多文件，用箭头排序，再合并为一个文件。","Выберите два или более файла, упорядочьте стрелками и объедините в один.","İki veya daha fazla dosya seçin, oklarla sıralayın ve tek dosyada birleştirin."],
mergePick:["📂 اختر ملفات PDF","📂 Pick PDF files","📂 PDF فائلیں چنیں","📂 انتخاب فایل‌های PDF","📂 Choisir des PDF","📂 Escolher PDFs","📂 Elegir archivos PDF","📂 PDF-Dateien wählen","📂 PDF फ़ाइलें चुनें","📂 选择 PDF 文件","📂 Выбрать файлы PDF","📂 PDF dosyaları seç"],
mergeDo:["📑 ادمج الآن","📑 Merge now","📑 اب ملائیں","📑 اکنون ادغام کن","📑 Fusionner","📑 Mesclar agora","📑 Unir ahora","📑 Jetzt zusammenführen","📑 अभी जोड़ें","📑 立即合并","📑 Объединить","📑 Şimdi birleştir"],
mergeDownload:["⬇ تحميل الملف المدمج ({n} صفحة)","⬇ Download merged file ({n} pages)","⬇ ملی ہوئی فائل ڈاؤن لوڈ کریں ({n} صفحات)","⬇ دانلود فایل ادغام‌شده ({n} صفحه)","⬇ Télécharger le fichier fusionné ({n} pages)","⬇ Baixar arquivo mesclado ({n} páginas)","⬇ Descargar archivo unido ({n} páginas)","⬇ Zusammengeführte Datei laden ({n} Seiten)","⬇ जुड़ी फ़ाइल डाउनलोड करें ({n} पृष्ठ)","⬇ 下载合并文件（{n} 页）","⬇ Скачать объединённый файл ({n} стр.)","⬇ Birleştirilmiş dosyayı indir ({n} sayfa)"],
mergeNeed:["اختر ملفين على الأقل للدمج.","Pick at least two files to merge.","ملانے کے لیے کم از کم دو فائلیں چنیں۔","برای ادغام دست‌کم دو فایل انتخاب کنید.","Choisissez au moins deux fichiers.","Escolha pelo menos dois arquivos.","Elige al menos dos archivos.","Mindestens zwei Dateien wählen.","कम से कम दो फ़ाइलें चुनें।","请至少选择两个文件。","Выберите минимум два файла.","En az iki dosya seçin."],
merging:["جارٍ الدمج…","Merging…","ملایا جا رہا ہے…","در حال ادغام…","Fusion en cours…","Mesclando…","Uniendo…","Zusammenführen…","जोड़ा जा रहा है…","正在合并…","Объединение…","Birleştiriliyor…"],
mergeFail:["تعذّر دمج أحد الملفات. تأكد أنه PDF صحيح وغير محمي بكلمة مرور.","Could not merge one of the files. Check it is a valid, unprotected PDF.","ایک فائل نہیں مل سکی۔ یقینی بنائیں کہ درست PDF ہے۔","ادغام یک فایل ممکن نشد. از سالم بودن PDF مطمئن شوید.","Fusion impossible pour un fichier. Vérifiez le PDF.","Não foi possível mesclar um arquivo. Confira o PDF.","No se pudo unir un archivo. Revisa el PDF.","Eine Datei konnte nicht zusammengeführt werden. PDF prüfen.","एक फ़ाइल नहीं जुड़ सकी। PDF जाँचें।","某个文件无法合并，请检查 PDF。","Не удалось объединить файл. Проверьте PDF.","Bir dosya birleştirilemedi. PDF'yi kontrol edin."],
moveUp:["نقل لأعلى","Move up","اوپر لے جائیں","انتقال به بالا","Monter","Mover para cima","Subir","Nach oben","ऊपर ले जाएँ","上移","Вверх","Yukarı taşı"],
moveDown:["نقل لأسفل","Move down","نیچے لے جائیں","انتقال به پایین","Descendre","Mover para baixo","Bajar","Nach unten","नीचे ले जाएँ","下移","Вниз","Aşağı taşı"],
removeFile:["حذف من القائمة","Remove from list","فہرست سے ہٹائیں","حذف از فهرست","Retirer de la liste","Remover da lista","Quitar de la lista","Aus Liste entfernen","सूची से हटाएँ","从列表移除","Убрать из списка","Listeden kaldır"],
editSign:["✍️ توقيع","✍️ Sign","✍️ دستخط","✍️ امضا","✍️ Signer","✍️ Assinar","✍️ Firmar","✍️ Unterschreiben","✍️ हस्ताक्षर","✍️ 签名","✍️ Подпись","✍️ İmza"],
signTitle:["✍️ ارسم توقيعك","✍️ Draw your signature","✍️ اپنا دستخط بنائیں","✍️ امضای خود را بکشید","✍️ Dessinez votre signature","✍️ Desenhe sua assinatura","✍️ Dibuja tu firma","✍️ Unterschrift zeichnen","✍️ अपना हस्ताक्षर बनाएँ","✍️ 绘制您的签名","✍️ Нарисуйте подпись","✍️ İmzanızı çizin"],
signHint:["ارسم بإصبعك داخل المربع، ثم اضغط «وضع التوقيع». بعدها يمكنك سحبه وتكبيره على الصفحة.","Draw with your finger in the box, then tap Place signature. Then drag and resize it on the page.","انگلی سے خانے میں بنائیں، پھر دستخط رکھیں دبائیں۔","با انگشت در کادر بکشید، سپس «قرار دادن امضا» را بزنید.","Dessinez au doigt dans le cadre, puis touchez Placer la signature.","Desenhe com o dedo na caixa e toque em Colocar assinatura.","Dibuja con el dedo en el cuadro y toca Colocar firma.","Mit dem Finger ins Feld zeichnen, dann Unterschrift setzen tippen.","उंगली से बॉक्स में बनाएँ, फिर हस्ताक्षर रखें दबाएँ।","用手指在框内绘制，然后点按放置签名。","Нарисуйте пальцем в рамке и нажмите «Поставить подпись».","Parmağınızla kutuya çizin, sonra İmzayı yerleştir'e dokunun."],
signClear:["مسح الرسم","Clear drawing","مٹائیں","پاک کردن","Effacer","Limpar","Borrar","Löschen","मिटाएँ","清除","Стереть","Temizle"],
signPlace:["وضع التوقيع","Place signature","دستخط رکھیں","قرار دادن امضا","Placer la signature","Colocar assinatura","Colocar firma","Unterschrift setzen","हस्ताक्षर रखें","放置签名","Поставить подпись","İmzayı yerleştir"],
signSize:["الحجم","Size","سائز","اندازه","Taille","Tamanho","Tamaño","Größe","आकार","大小","Размер","Boyut"],
signHintTap:["اضغط على الصفحة في مكان التوقيع.","Tap the page where the signature should go.","صفحے پر دستخط کی جگہ ٹیپ کریں۔","روی صفحه در محل امضا ضربه بزنید.","Touchez la page à l'endroit de la signature.","Toque na página onde vai a assinatura.","Toca la página donde va la firma.","Tippen Sie auf die Stelle für die Unterschrift.","पृष्ठ पर हस्ताक्षर की जगह टैप करें।","点按页面上签名的位置。","Нажмите на место подписи на странице.","İmzanın yerine sayfaya dokunun."],
pdfTools:["🧰 أدوات PDF", "🧰 PDF tools", "🧰 PDF ٹولز", "🧰 ابزار PDF", "🧰 Outils PDF", "🧰 Ferramentas PDF", "🧰 Herramientas PDF", "🧰 PDF-Werkzeuge", "🧰 PDF टूल", "🧰 PDF 工具", "🧰 Инструменты PDF", "🧰 PDF araçları"],
pdfToolsTitle:["🧰 أدوات PDF", "🧰 PDF tools", "🧰 PDF ٹولز", "🧰 ابزار PDF", "🧰 Outils PDF", "🧰 Ferramentas PDF", "🧰 Herramientas PDF", "🧰 PDF-Werkzeuge", "🧰 PDF टूल", "🧰 PDF 工具", "🧰 Инструменты PDF", "🧰 PDF araçları"],
pdfToolsHint:["قسّم ملف PDF أو اضغطه على هاتفك دون رفع إلى أي مكان.", "Split or compress a PDF on your phone, without uploading it anywhere.", "PDF کو فون پر تقسیم یا کمپریس کریں، کہیں اپ لوڈ کیے بغیر۔", "PDF را روی گوشی تقسیم یا فشرده کنید، بدون بارگذاری.", "Divisez ou compressez un PDF sur votre téléphone, sans envoi.", "Divida ou comprima um PDF no celular, sem enviar a lugar nenhum.", "Divide o comprime un PDF en tu teléfono, sin subirlo.", "PDF auf dem Handy teilen oder komprimieren, ohne Hochladen.", "PDF को फ़ोन पर बाँटें या संपीड़ित करें, कहीं अपलोड किए बिना।", "在手机上拆分或压缩 PDF，不会上传到任何地方。", "Разделяйте или сжимайте PDF на телефоне без загрузки куда-либо.", "PDF'yi telefonunuzda bölün veya sıkıştırın, hiçbir yere yüklemeden."],
toolsPick:["📂 اختر ملف PDF", "📂 Pick a PDF file", "📂 PDF فائل چنیں", "📂 انتخاب فایل PDF", "📂 Choisir un PDF", "📂 Escolher um PDF", "📂 Elegir un PDF", "📂 PDF-Datei wählen", "📂 PDF फ़ाइल चुनें", "📂 选择 PDF 文件", "📂 Выбрать файл PDF", "📂 PDF dosyası seç"],
toolsFileInfo:["{name} • {n} صفحة • {size}", "{name} • {n} pages • {size}", "{name} • {n} صفحات • {size}", "{name} • {n} صفحه • {size}", "{name} • {n} pages • {size}", "{name} • {n} páginas • {size}", "{name} • {n} páginas • {size}", "{name} • {n} Seiten • {size}", "{name} • {n} पृष्ठ • {size}", "{name} • {n} 页 • {size}", "{name} • {n} стр. • {size}", "{name} • {n} sayfa • {size}"],
splitTitle:["✂️ تقسيم PDF", "✂️ Split PDF", "✂️ PDF تقسیم کریں", "✂️ تقسیم PDF", "✂️ Diviser le PDF", "✂️ Dividir PDF", "✂️ Dividir PDF", "✂️ PDF teilen", "✂️ PDF बाँटें", "✂️ 拆分 PDF", "✂️ Разделить PDF", "✂️ PDF böl"],
splitHint:["اكتب الصفحات المطلوبة مثل 1-3,5 لتحصل على ملف واحد بها.", "Type pages like 1-3,5 to get one file with them.", "صفحات 1-3,5 جیسے لکھیں تاکہ ایک فائل ملے۔", "صفحه‌ها را مانند 1-3,5 بنویسید تا یک فایل بگیرید.", "Écrivez les pages comme 1-3,5 pour un seul fichier.", "Digite páginas como 1-3,5 para um único arquivo.", "Escribe páginas como 1-3,5 para un solo archivo.", "Seiten wie 1-3,5 eingeben für eine Datei.", "1-3,5 जैसे पृष्ठ लिखें, एक फ़ाइल मिलेगी।", "输入 1-3,5 这样的页码，得到一个文件。", "Введите страницы вида 1-3,5, чтобы получить один файл.", "Tek dosya için 1-3,5 gibi sayfalar yazın."],
splitRangeLabel:["الصفحات المطلوبة", "Pages wanted", "مطلوبہ صفحات", "صفحه‌های خواسته‌شده", "Pages voulues", "Páginas desejadas", "Páginas deseadas", "Gewünschte Seiten", "चाहिए पृष्ठ", "需要的页码", "Нужные страницы", "İstenen sayfalar"],
splitEach:["كل صفحة في ملف منفصل (ZIP)", "Each page as a separate file (ZIP)", "ہر صفحہ الگ فائل میں (ZIP)", "هر صفحه در فایل جدا (ZIP)", "Chaque page en fichier séparé (ZIP)", "Cada página em arquivo separado (ZIP)", "Cada página en un archivo separado (ZIP)", "Jede Seite als eigene Datei (ZIP)", "हर पृष्ठ अलग फ़ाइल में (ZIP)", "每页一个单独文件 (ZIP)", "Каждая страница отдельным файлом (ZIP)", "Her sayfa ayrı dosyada (ZIP)"],
splitDo:["✂️ قسّم الآن", "✂️ Split now", "✂️ اب تقسیم کریں", "✂️ اکنون تقسیم کن", "✂️ Diviser", "✂️ Dividir agora", "✂️ Dividir ahora", "✂️ Jetzt teilen", "✂️ अभी बाँटें", "✂️ 立即拆分", "✂️ Разделить", "✂️ Şimdi böl"],
splitDownload:["⬇ تحميل الناتج ({n} صفحة)", "⬇ Download result ({n} pages)", "⬇ نتیجہ ڈاؤن لوڈ کریں ({n} صفحات)", "⬇ دانلود نتیجه ({n} صفحه)", "⬇ Télécharger le résultat ({n} pages)", "⬇ Baixar resultado ({n} páginas)", "⬇ Descargar resultado ({n} páginas)", "⬇ Ergebnis laden ({n} Seiten)", "⬇ परिणाम डाउनलोड करें ({n} पृष्ठ)", "⬇ 下载结果（{n} 页）", "⬇ Скачать результат ({n} стр.)", "⬇ Sonucu indir ({n} sayfa)"],
splitDownloadZip:["⬇ تحميل ملفات الصفحات ({n} ملف ZIP)", "⬇ Download page files ({n} files, ZIP)", "⬇ صفحات کی فائلیں ڈاؤن لوڈ کریں ({n} فائلیں ZIP)", "⬇ دانلود فایل‌های صفحه ({n} فایل ZIP)", "⬇ Télécharger les pages ({n} fichiers ZIP)", "⬇ Baixar páginas ({n} arquivos ZIP)", "⬇ Descargar páginas ({n} archivos ZIP)", "⬇ Seitendateien laden ({n} Dateien ZIP)", "⬇ पृष्ठ फ़ाइलें डाउनलोड करें ({n} फ़ाइल ZIP)", "⬇ 下载页面文件（{n} 个文件 ZIP）", "⬇ Скачать страницы ({n} файлов ZIP)", "⬇ Sayfa dosyalarını indir ({n} dosya ZIP)"],
splitBadRange:["اكتب صفحات صحيحة ضمن {n} صفحة، مثل 1-3,5.", "Enter valid pages within {n} pages, like 1-3,5.", "{n} صفحات کے اندر درست صفحات لکھیں، جیسے 1-3,5۔", "صفحه‌های درست در {n} صفحه بنویسید، مانند 1-3,5.", "Entrez des pages valides sur {n}, comme 1-3,5.", "Digite páginas válidas de {n}, como 1-3,5.", "Escribe páginas válidas de {n}, como 1-3,5.", "Gültige Seiten von {n} eingeben, wie 1-3,5.", "{n} पृष्ठों में सही पृष्ठ लिखें, जैसे 1-3,5।", "请输入 {n} 页内的有效页码，如 1-3,5。", "Введите верные страницы из {n}, например 1-3,5.", "{n} sayfa içinde geçerli sayfalar yazın, örn. 1-3,5."],
splitting:["جارٍ التقسيم…", "Splitting…", "تقسیم ہو رہا ہے…", "در حال تقسیم…", "Division en cours…", "Dividindo…", "Dividiendo…", "Teilen…", "बाँटा जा रहा है…", "正在拆分…", "Разделение…", "Bölünüyor…"],
compressTitle:["🗜️ ضغط PDF", "🗜️ Compress PDF", "🗜️ PDF کمپریس کریں", "🗜️ فشرده‌سازی PDF", "🗜️ Compresser le PDF", "🗜️ Comprimir PDF", "🗜️ Comprimir PDF", "🗜️ PDF komprimieren", "🗜️ PDF संपीड़ित करें", "🗜️ 压缩 PDF", "🗜️ Сжать PDF", "🗜️ PDF sıkıştır"],
compressHint:["يُعاد رسم الصفحات صورًا أصغر؛ لذلك لن يبقى النص قابلًا للبحث أو النسخ في النسخة المضغوطة.", "Pages are redrawn as smaller images, so text will not stay searchable or copyable in the compressed copy.", "صفحات چھوٹی تصویروں میں بدلیں گے، اس لیے متن تلاش یا نقل کے قابل نہیں رہے گا۔", "صفحه‌ها به تصویر کوچک‌تر تبدیل می‌شوند؛ متن در نسخهٔ فشرده قابل جستجو یا کپی نیست.", "Les pages sont redessinées en images plus petites ; le texte ne sera plus cherchable ni copiable.", "As páginas viram imagens menores; o texto não ficará pesquisável nem copiável.", "Las páginas se redibujan como imágenes menores; el texto no será buscable ni copiable.", "Seiten werden als kleinere Bilder neu gezeichnet; Text bleibt nicht such- oder kopierbar.", "पृष्ठ छोटी छवियों में बनेंगे; पाठ खोजने या कॉपी करने योग्य नहीं रहेगा।", "页面将重绘为更小的图片，压缩版中的文字将无法搜索或复制。", "Страницы перерисовываются меньшими изображениями; текст нельзя будет искать или копировать.", "Sayfalar daha küçük görüntüler olarak çizilir; metin aranabilir veya kopyalanabilir kalmaz."],
compressQualityLabel:["جودة الضغط", "Compression quality", "کمپریشن معیار", "کیفیت فشرده‌سازی", "Qualité de compression", "Qualidade da compressão", "Calidad de compresión", "Komprimierungsqualität", "संपीड़न गुणवत्ता", "压缩质量", "Качество сжатия", "Sıkıştırma kalitesi"],
compressLight:["خفيف — جودة أعلى", "Light — higher quality", "ہلکا — بہتر معیار", "سبک — کیفیت بالاتر", "Léger — meilleure qualité", "Leve — maior qualidade", "Ligero — mayor calidad", "Leicht — höhere Qualität", "हल्का — बेहतर गुणवत्ता", "轻度 — 质量更高", "Лёгкое — качество выше", "Hafif — daha yüksek kalite"],
compressMedium:["متوسط — متوازن", "Medium — balanced", "درمیانہ — متوازن", "متوسط — متعادل", "Moyen — équilibré", "Médio — equilibrado", "Medio — equilibrado", "Mittel — ausgewogen", "मध्यम — संतुलित", "中度 — 平衡", "Среднее — сбалансированно", "Orta — dengeli"],
compressStrong:["قوي — حجم أصغر", "Strong — smaller size", "مضبوط — چھوٹا حجم", "قوی — حجم کوچک‌تر", "Fort — taille réduite", "Forte — tamanho menor", "Fuerte — tamaño menor", "Stark — kleiner", "मज़बूत — छोटा आकार", "强力 — 体积更小", "Сильное — размер меньше", "Güçlü — daha küçük boyut"],
compressDo:["🗜️ اضغط الآن", "🗜️ Compress now", "🗜️ اب کمپریس کریں", "🗜️ اکنون فشرده کن", "🗜️ Compresser", "🗜️ Comprimir agora", "🗜️ Comprimir ahora", "🗜️ Jetzt komprimieren", "🗜️ अभी संपीड़ित करें", "🗜️ 立即压缩", "🗜️ Сжать", "🗜️ Şimdi sıkıştır"],
compressing:["جارٍ الضغط… صفحة {i} من {n}", "Compressing… page {i} of {n}", "کمپریس ہو رہا ہے… صفحہ {i} از {n}", "در حال فشرده‌سازی… صفحهٔ {i} از {n}", "Compression… page {i} sur {n}", "Comprimindo… página {i} de {n}", "Comprimiendo… página {i} de {n}", "Komprimieren… Seite {i} von {n}", "संपीड़ित हो रहा है… पृष्ठ {i}/{n}", "正在压缩…第 {i}/{n} 页", "Сжатие… страница {i} из {n}", "Sıkıştırılıyor… sayfa {i}/{n}"],
compressDone:["الحجم قبل: {before} • بعد: {after}", "Size before: {before} • after: {after}", "حجم پہلے: {before} • بعد: {after}", "حجم پیش از: {before} • پس از: {after}", "Taille avant : {before} • après : {after}", "Tamanho antes: {before} • depois: {after}", "Tamaño antes: {before} • después: {after}", "Größe vorher: {before} • nachher: {after}", "आकार पहले: {before} • बाद: {after}", "压缩前：{before} • 压缩后：{after}", "Размер до: {before} • после: {after}", "Boyut önce: {before} • sonra: {after}"],
compressDownload:["⬇ تحميل الملف المضغوط ({size})", "⬇ Download compressed file ({size})", "⬇ کمپریس فائل ڈاؤن لوڈ کریں ({size})", "⬇ دانلود فایل فشرده ({size})", "⬇ Télécharger le fichier compressé ({size})", "⬇ Baixar arquivo comprimido ({size})", "⬇ Descargar archivo comprimido ({size})", "⬇ Komprimierte Datei laden ({size})", "⬇ संपीड़ित फ़ाइल डाउनलोड करें ({size})", "⬇ 下载压缩文件（{size}）", "⬇ Скачать сжатый файл ({size})", "⬇ Sıkıştırılmış dosyayı indir ({size})"],
toolsFail:["تعذّر تنفيذ العملية. تأكد أن الملف PDF صحيح وغير محمي بكلمة مرور.", "Could not do this. Check the file is a valid, unprotected PDF.", "یہ نہیں ہو سکا۔ یقینی بنائیں کہ فائل درست PDF ہے۔", "انجام نشد. از سالم بودن PDF مطمئن شوید.", "Impossible. Vérifiez que le PDF est valide et sans mot de passe.", "Não foi possível. Confira se o PDF é válido e sem senha.", "No se pudo. Revisa que el PDF sea válido y sin contraseña.", "Nicht möglich. PDF muss gültig und ohne Passwort sein.", "नहीं हो सका। PDF सही और बिना पासवर्ड हो।", "无法完成。请确认 PDF 有效且无密码。", "Не удалось. PDF должен быть исправным и без пароля.", "Yapılamadı. PDF geçerli ve parolasız olmalı."],
frBtn:["🔁 بحث واستبدال", "🔁 Find & replace", "🔁 تلاش اور تبدیلی", "🔁 جستجو و جایگزینی", "🔁 Rechercher-remplacer", "🔁 Localizar e substituir", "🔁 Buscar y reemplazar", "🔁 Suchen & ersetzen", "🔁 खोजें और बदलें", "🔁 查找替换", "🔁 Найти и заменить", "🔁 Bul ve değiştir"],
frTitle:["🔁 بحث واستبدال في PDF", "🔁 Find & replace in PDF", "🔁 PDF میں تلاش اور تبدیلی", "🔁 جستجو و جایگزینی در PDF", "🔁 Rechercher-remplacer dans le PDF", "🔁 Localizar e substituir no PDF", "🔁 Buscar y reemplazar en PDF", "🔁 Suchen & ersetzen im PDF", "🔁 PDF में खोजें और बदलें", "🔁 在 PDF 中查找替换", "🔁 Найти и заменить в PDF", "🔁 PDF'de bul ve değiştir"],
frHint:["يُستبدل النص في نسخة محفوظة جديدة، ويمكنك التراجع قبل الحفظ.", "Text is replaced in a newly saved copy; you can undo before saving.", "متن نئی محفوظ نقل میں بدلے گا؛ محفوظ کرنے سے پہلے واپس لے سکتے ہیں۔", "متن در نسخهٔ ذخیره‌شدهٔ جدید جایگزین می‌شود؛ پیش از ذخیره می‌توانید برگردانید.", "Le texte est remplacé dans une nouvelle copie ; annulation possible avant enregistrement.", "O texto é substituído numa cópia nova; dá para desfazer antes de salvar.", "El texto se reemplaza en una copia nueva; puedes deshacer antes de guardar.", "Text wird in einer neuen Kopie ersetzt; vor dem Speichern rückgängig möglich.", "पाठ नई प्रति में बदलेगा; सहेजने से पहले पूर्ववत कर सकते हैं।", "文字将在新保存的副本中替换；保存前可撤销。", "Текст заменяется в новой копии; до сохранения можно отменить.", "Metin yeni kaydedilen kopyada değişir; kaydetmeden geri alabilirsiniz."],
frFind:["ابحث عن", "Find", "تلاش کریں", "جستجو", "Rechercher", "Localizar", "Buscar", "Suchen", "खोजें", "查找", "Найти", "Bul"],
frReplaceWith:["استبدل بـ", "Replace with", "اس سے بدلیں", "جایگزین با", "Remplacer par", "Substituir por", "Reemplazar con", "Ersetzen durch", "इससे बदलें", "替换为", "Заменить на", "Şununla değiştir"],
frCount:["وُجدت {n} نتيجة", "Found {n} matches", "{n} نتائج ملے", "{n} نتیجه یافت شد", "{n} résultats trouvés", "{n} resultados encontrados", "{n} resultados encontrados", "{n} Treffer gefunden", "{n} परिणाम मिले", "找到 {n} 处", "Найдено совпадений: {n}", "{n} sonuç bulundu"],
frNone:["لا توجد نتائج لهذا النص.", "No matches for this text.", "اس متن کے نتائج نہیں۔", "برای این متن نتیجه‌ای نیست.", "Aucun résultat pour ce texte.", "Nenhum resultado para este texto.", "Sin resultados para este texto.", "Keine Treffer für diesen Text.", "इस पाठ के परिणाम नहीं।", "此文字无结果。", "Совпадений для этого текста нет.", "Bu metin için sonuç yok."],
frSearching:["جارٍ البحث…", "Searching…", "تلاش ہو رہی ہے…", "در حال جستجو…", "Recherche…", "Buscando…", "Buscando…", "Suchen…", "खोजा जा रहा है…", "正在查找…", "Поиск…", "Aranıyor…"],
frOne:["استبدال واحد", "Replace one", "ایک بدلیں", "جایگزینی یکی", "Remplacer un", "Substituir um", "Reemplazar uno", "Einen ersetzen", "एक बदलें", "替换一处", "Заменить одно", "Birini değiştir"],
frAll:["استبدال الكل", "Replace all", "سب بدلیں", "جایگزینی همه", "Tout remplacer", "Substituir tudo", "Reemplazar todo", "Alle ersetzen", "सब बदलें", "全部替换", "Заменить все", "Tümünü değiştir"],
frDone:["استُبدلت {n} نتيجة. اضغط حفظ لتنزيل النسخة المعدّلة.", "Replaced {n} matches. Tap Save to download the edited copy.", "{n} نتائج بدلے گئے۔ محفوظ دبائیں۔", "{n} نتیجه جایگزین شد. برای دانلود ذخیره را بزنید.", "{n} résultats remplacés. Touchez Enregistrer pour télécharger.", "{n} resultados substituídos. Toque em Salvar para baixar.", "{n} resultados reemplazados. Toca Guardar para descargar.", "{n} Treffer ersetzt. Speichern tippen zum Laden.", "{n} परिणाम बदले गए। डाउनलोड के लिए सहेजें दबाएँ।", "已替换 {n} 处。点按保存下载修改版。", "Заменено совпадений: {n}. Нажмите «Сохранить», чтобы скачать.", "{n} sonuç değiştirildi. İndirmek için Kaydet'e dokunun."],
editCount:["التعديلات: {n}","Edits: {n}","ترمیمات: {n}","ویرایش‌ها: {n}","Modifications : {n}","Edições: {n}","Ediciones: {n}","Änderungen: {n}","संपादन: {n}","修改：{n}","Изменений: {n}","Düzenleme: {n}"],
pdfError:["تعذّر عرض ملف PDF هذا؛ فقد يكون تالفًا أو محميًا. يمكنك تحميله وفتحه في تطبيق آخر.","This PDF could not be displayed; it may be damaged or protected. You can download it and open it in another app.","یہ PDF نہیں دکھائی جا سکی؛ خراب یا محفوظ ہو سکتی ہے۔ ڈاؤن لوڈ کر کے دوسری ایپ میں کھولیں۔","این PDF نمایش داده نشد؛ شاید خراب یا محافظت‌شده است. می‌توانید آن را بارگیری و در برنامه‌ای دیگر باز کنید.","Ce PDF n'a pas pu s'afficher ; il est peut-être endommagé ou protégé. Téléchargez-le pour l'ouvrir ailleurs.","Este PDF não pôde ser exibido; pode estar danificado ou protegido. Baixe-o e abra em outro app.","Este PDF no se pudo mostrar; puede estar dañado o protegido. Descárgalo y ábrelo en otra app.","Dieses PDF konnte nicht angezeigt werden; es ist evtl. beschädigt oder geschützt. Laden Sie es herunter und öffnen Sie es in einer anderen App.","यह PDF नहीं दिख सकी; क्षतिग्रस्त या सुरक्षित हो सकती है। डाउनलोड करके दूसरे ऐप में खोलें।","此 PDF 无法显示；可能已损坏或受保护。您可以下载后在其他应用中打开。","Этот PDF не удалось показать; он может быть повреждён или защищён. Скачайте его и откройте в другом приложении.","Bu PDF gösterilemedi; bozuk veya korumalı olabilir. İndirip başka bir uygulamada açabilirsiniz."],
pdfPassword:["هذا الملف محمي بكلمة مرور. أدخل كلمة المرور لفتحه:","This file is password-protected. Enter the password to open it:","یہ فائل پاس ورڈ سے محفوظ ہے۔ کھولنے کے لیے پاس ورڈ لکھیں:","این فایل رمز دارد. برای باز کردن رمز را وارد کنید:","Ce fichier est protégé par mot de passe. Entrez le mot de passe :","Este arquivo tem senha. Digite a senha para abrir:","Este archivo tiene contraseña. Escribe la contraseña:","Diese Datei ist passwortgeschützt. Passwort eingeben:","यह फ़ाइल पासवर्ड से सुरक्षित है। खोलने के लिए पासवर्ड लिखें:","此文件受密码保护。请输入密码打开：","Файл защищён паролем. Введите пароль:","Bu dosya parola korumalı. Açmak için parolayı girin:"],
pdfPasswordWrong:["كلمة المرور غير صحيحة. حاول مرة أخرى:","Wrong password. Try again:","غلط پاس ورڈ۔ دوبارہ کوشش کریں:","رمز نادرست است. دوباره تلاش کنید:","Mot de passe incorrect. Réessayez :","Senha incorreta. Tente de novo:","Contraseña incorrecta. Inténtalo otra vez:","Falsches Passwort. Erneut versuchen:","गलत पासवर्ड। फिर कोशिश करें:","密码不正确。请重试：","Неверный пароль. Попробуйте ещё раз:","Parola yanlış. Tekrar deneyin:"],
pdfSearchPreparing:["جارٍ تجهيز نص PDF للبحث… حاول بعد لحظات.","Preparing the PDF text for search… try again in a moment.","تلاش کے لیے PDF متن تیار ہو رہا ہے… تھوڑی دیر بعد کوشش کریں۔","متن PDF برای جستجو آماده می‌شود… کمی بعد تلاش کنید.","Préparation du texte PDF pour la recherche… réessayez dans un instant.","Preparando o texto do PDF para busca… tente em instantes.","Preparando el texto del PDF para buscar… inténtalo en un momento.","PDF-Text wird für die Suche vorbereitet… gleich erneut versuchen.","खोज के लिए PDF पाठ तैयार हो रहा है… थोड़ी देर में कोशिश करें।","正在准备 PDF 文本以供搜索…稍后再试。","Текст PDF готовится к поиску… попробуйте через момент.","Arama için PDF metni hazırlanıyor… birazdan tekrar deneyin."],
cleared:["حُذف المحفوظ. في المرة التالية ستختار ملفًا من البداية.","Saved file cleared. Next time you'll pick a file from scratch.","محفوظ مٹ گیا۔ اگلی بار فائل شروع سے چنیں گے۔","ذخیره پاک شد. دفعهٔ بعد فایل را از اول انتخاب می‌کنید.","Enregistrement effacé. La prochaine fois, vous choisirez un fichier.","Salvo apagado. Da próxima vez você escolherá um arquivo.","Guardado borrado. La próxima vez elegirás un archivo.","Gespeichertes gelöscht. Nächstes Mal wählst du eine Datei neu.","सहेजा मिट गया। अगली बार फ़ाइल शुरू से चुनेंगे।","已清除保存。下次您将重新选择文件。","Сохранённое очищено. В следующий раз выберете файл заново.","Kaydedilen silindi. Sonraki sefer dosyayı baştan seçeceksiniz."],
clearFail:["تعذّر حذف المحفوظ.","I couldn't clear the saved file.","محفوظ نہیں مٹا سکا۔","نتوانستم ذخیره را پاک کنم.","Impossible d'effacer l'enregistrement.","Não consegui apagar o salvo.","No pude borrar lo guardado.","Gespeichertes konnte nicht gelöscht werden.","सहेजा नहीं मिटा सका।","无法清除已保存文件。","Не удалось очистить сохранённое.","Kaydedilen silinemedi."],
chosenFail:["تعذّر فتح الملف الذي اخترته.","I couldn't open the file you picked.","منتخب فائل نہیں کھول سکا۔","نتوانستم فایل انتخابی را باز کنم.","Impossible d'ouvrir le fichier choisi.","Não consegui abrir o arquivo escolhido.","No pude abrir el archivo elegido.","Die gewählte Datei konnte nicht geöffnet werden.","चुनी हुई फ़ाइल नहीं खोल सका।","无法打开您选择的文件。","Не удалось открыть выбранный файл.","Seçtiğiniz dosya açılamadı."],
installHint:["للتثبيت كتطبيق: افتح ABM file reader من رابط الإنترنت، ثم اضغط «تثبيت». يعمل هذا الملف وحده دون اتصال بالإنترنت.","To install as an app: open ABM file reader from its internet link, then tap Install. This file alone works offline.","ایپ کے طور پر انسٹال کرنے کے لیے ABM file reader انٹرنیٹ لنک سے کھولیں، پھر انسٹال دبائیں۔ یہ فائل اکیلے آف لائن چلتی ہے۔","برای نصب به‌عنوان برنامه: ABM file reader را از پیوند اینترنتی باز کنید و نصب را بزنید. این فایل به‌تنهایی آفلاین کار می‌کند.","Pour installer l'app : ouvrez ABM file reader depuis son lien internet, puis touchez Installer. Ce fichier seul fonctionne hors ligne.","Para instalar como app: abra o ABM file reader pelo link da internet e toque em Instalar. Este arquivo sozinho funciona offline.","Para instalar como app: abre ABM file reader desde su enlace de internet y toca Instalar. Este archivo solo funciona sin conexión.","Zum Installieren: ABM file reader über den Internetlink öffnen und Installieren tippen. Diese Datei allein funktioniert offline.","ऐप के रूप में इंस्टॉल करने के लिए ABM file reader इंटरनेट लिंक से खोलें, फिर इंस्टॉल दबाएँ। यह फ़ाइल अकेले ऑफ़लाइन चलती है।","要安装为应用：从互联网链接打开 ABM file reader，然后点按安装。此文件本身可离线工作。","Чтобы установить приложение: откройте ABM file reader по интернет-ссылке и нажмите «Установить». Этот файл сам работает офлайн.","Uygulama olarak kurmak için ABM file reader'yi internet bağlantısından açıp Kur'a dokunun. Bu dosya tek başına çevrimdışı çalışır."]
};
var curLang="ar";
try{ curLang=localStorage.getItem("abm-lang")||(navigator.language||"ar").slice(0,2); }catch(e){}
if(LANGS.indexOf(curLang)<0) curLang="ar";
function t(key,vars){
  var row=I18N[key], str=row?row[LANGS.indexOf(curLang)]:key;
  if(vars) Object.keys(vars).forEach(function(k){ str=str.split("{"+k+"}").join(vars[k]); });
  return str;
}
window.__abmT=t;
var currentFile=null;
function applyLanguage(lang,reopen){
  if(LANGS.indexOf(lang)<0) lang="ar";
  curLang=lang;
  try{ localStorage.setItem("abm-lang",lang); }catch(e){}
  document.documentElement.lang=lang;
  document.documentElement.dir=["ar","ur","fa"].indexOf(lang)>=0?"rtl":"ltr";
  document.title="ABM";
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"),function(el){ el.textContent=t(el.getAttribute("data-i18n")); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"),function(el){ el.placeholder=t(el.getAttribute("data-i18n-ph")); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"),function(el){ el.setAttribute("aria-label",t(el.getAttribute("data-i18n-aria"))); });
  var sel=$("langSelect"); if(sel) sel.value=lang;
  var ih=$("installHint"); if(ih && !ih.classList.contains("hidden")) ih.textContent=t("installHint");
  var rh=$("rateHint"); if(rh && !rh.classList.contains("hidden")) rh.textContent=t("rateSoon");
  if(typeof renderRecent==="function") renderRecent();
  var sp=$("splash"); if(sp) sp.setAttribute("aria-label","ABM");
  if(typeof updateFsBtn==="function") updateFsBtn();
  if(typeof updateEditHint==="function") updateEditHint();
  if(reopen && currentFile && current && !viewerWrap.classList.contains("hidden")){
    savedScroll=currentScroll();
    openFile(currentFile,false);
  }
}

var viewer = $("viewer"), startEl = $("start"), toolbar = $("toolbar"), viewerWrap = $("viewerWrap");
var statusEl = $("status"), fileNameEl = $("fileName");
var blobUrls = [];
var current = null;          // {name, kind:'iframe'|'doc'|'media'}
var fontScale = 1;
var savedScroll = 0;
var hits = [], hitIndex = -1, lastQuery = "";
var clearArmed = false, clearTimer = null;
applyLanguage(curLang,false);

function setStatus(msg){ statusEl.textContent = msg || ""; }
function newBlobUrl(blob){ var u = URL.createObjectURL(blob); blobUrls.push(u); return u; }
function revokeBlobs(){ blobUrls.forEach(function(u){ try{ URL.revokeObjectURL(u); }catch(e){} }); blobUrls = []; }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmtSize(n){
  if(n == null) return "";
  if(n < 1024) return n + " " + t("bytes");
  if(n < 1024*1024) return (n/1024).toFixed(1) + " KB";
  if(n < 1024*1024*1024) return (n/1048576).toFixed(1) + " MB";
  return (n/1073741824).toFixed(2) + " GB";
}
function extOf(name){ var m = /\.([^.\\/]+)$/.exec(name || ""); return m ? m[1].toLowerCase() : ""; }

/* ================= IndexedDB: حفظ آخر ملف/مجلد + مكان التمرير والخط ================= */
var DB_NAME = "abm-reader", STORE = "state";
function idb(){
  return new Promise(function(resolve, reject){
    var req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = function(){ req.result.createObjectStore(STORE); };
    req.onsuccess = function(){ resolve(req.result); };
    req.onerror = function(){ reject(req.error); };
  });
}
function idbGet(key){
  return idb().then(function(db){ return new Promise(function(resolve, reject){
    var r = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
    r.onsuccess = function(){ resolve(r.result); };
    r.onerror = function(){ reject(r.error); };
  }); });
}
function idbSet(key, val){
  return idb().then(function(db){ return new Promise(function(resolve, reject){
    var tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(val, key);
    tx.oncomplete = function(){ resolve(); };
    tx.onerror = function(){ reject(tx.error); };
    tx.onabort = function(){ reject(tx.error); };
  }); });
}
function idbDel(key){
  return idb().then(function(db){ return new Promise(function(resolve, reject){
    var tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(key);
    tx.oncomplete = function(){ resolve(); };
    tx.onerror = function(){ reject(tx.error); };
  }); });
}
function saveLast(data){
  // الحفظ في الخلفية عشان الفتح ما يتعطلش، خصوصًا مع مجلد محادثة كبير
  idbSet("last", data).then(function(){
    $("clearBtn").classList.remove("hidden");
  }).catch(function(){
    setStatus(t("saveFail"));
  });
}
/* ================= آخر الملفات ================= */
/* لما ABM يتنشر على Google Play، حط معرّف الحزمة هنا (مثال: com.example.abm)
   وزر «قيّم التطبيق» هيفتح صفحة التقييم على طول. */
var ABM_PLAY_PACKAGE = "";
var RECENT_MAX = 6, RECENT_BUDGET = 200 * 1024 * 1024;
var recentFiles = [];
function recentIdOf(name, size, lastModified){
  return String(name || "") + "|" + (size || 0) + "|" + (lastModified || 0);
}
function recentItem(file, openedAt){
  return { id: recentIdOf(file.name, file.size, file.lastModified),
           name: file.name, size: file.size || 0, type: file.type || "",
           lastModified: file.lastModified || 0, openedAt: openedAt || Date.now(), file: file };
}
function normalizeRecent(list){
  if(!Array.isArray(list)) return [];
  var seen = {}, out = [];
  list.filter(function(it){ return it && it.file && it.name; })
      .sort(function(a, b){ return (b.openedAt || 0) - (a.openedAt || 0); })
      .forEach(function(it){
        it.id = it.id || recentIdOf(it.name, it.size, it.lastModified);
        if(seen[it.id]) return;
        seen[it.id] = 1; out.push(it);
      });
  return trimRecent(out);
}
function trimRecent(list){
  var out = list.slice(0, RECENT_MAX);
  function total(){ return out.reduce(function(n, it){ return n + (it.size || 0); }, 0); }
  while(out.length > 1 && total() > RECENT_BUDGET) out.pop();
  return out;
}
function persistRecent(list){
  var attempt = trimRecent(list.slice());
  function trySave(){
    return idbSet("recent", attempt).catch(function(err){
      if(attempt.length > 1){ attempt.pop(); return trySave(); }
      throw err;
    });
  }
  return trySave().then(function(){
    recentFiles = attempt;
    renderRecent();
  });
}
function saveRecent(file){
  var item = recentItem(file, Date.now());
  recentFiles = trimRecent([item].concat(recentFiles.filter(function(it){ return it.id !== item.id; })));
  renderRecent();
  // ادمج مع المحفوظ عشان ملف اتفتح بسرعة قبل ما القائمة تتحمّل ما يضيعش
  idbGet("recent").catch(function(){ return null; }).then(function(stored){
    var merged = normalizeRecent([item].concat(recentFiles, stored || []));
    return persistRecent(merged);
  }).catch(function(){ /* آخر ملف لسه محفوظ لوحده حتى لو القائمة ما اتحفظتش */ });
}
function renderRecent(){
  var section = $("recentSection"), list = $("recentList");
  if(!section || !list) return;
  list.innerHTML = "";
  if(!recentFiles || !recentFiles.length){ section.classList.add("hidden"); return; }
  section.classList.remove("hidden");
  recentFiles.forEach(function(item){
    var row = document.createElement("div"); row.className = "recent-item";
    var open = document.createElement("button");
    open.type = "button"; open.className = "recent-open";
    var icon = document.createElement("span"); icon.className = "recent-icon";
    icon.textContent = (extOf(item.name) || "FILE").slice(0, 5).toUpperCase();
    var text = document.createElement("span"); text.className = "recent-text";
    var name = document.createElement("span"); name.className = "recent-name";
    name.textContent = item.name; name.title = item.name;
    var meta = document.createElement("span"); meta.className = "recent-meta";
    var when = "";
    try{ when = new Date(item.openedAt || Date.now()).toLocaleDateString(curLang); }catch(e){}
    meta.textContent = fmtSize(item.size) + (when ? " · " + when : "");
    text.appendChild(name); text.appendChild(meta);
    open.appendChild(icon); open.appendChild(text);
    open.addEventListener("click", function(){ savedScroll = 0; openFile(item.file, true); });
    var remove = document.createElement("button");
    remove.type = "button"; remove.className = "recent-remove"; remove.textContent = "×";
    remove.setAttribute("aria-label", t("removeRecent") + ": " + item.name);
    remove.title = t("removeRecent");
    remove.addEventListener("click", function(){
      recentFiles = recentFiles.filter(function(it){ return it.id !== item.id; });
      renderRecent();
      persistRecent(recentFiles).catch(function(){});
      // لو ده آخر ملف بيفتح لوحده، شيله من هناك كمان عشان ما يرجعش
      idbGet("last").then(function(last){
        if(last && last.kind === "file" && last.file &&
           recentIdOf(last.file.name, last.file.size, last.file.lastModified) === item.id){
          return Promise.all([idbDel("last"), idbDel("meta")]).then(function(){
            if(!recentFiles.length) $("clearBtn").classList.add("hidden");
          });
        }
      }).catch(function(){});
    });
    row.appendChild(open); row.appendChild(remove);
    list.appendChild(row);
  });
}
var metaTimer = null;
function saveMeta(){
  clearTimeout(metaTimer);
  metaTimer = setTimeout(function(){
    idbSet("meta", { scroll: currentScroll(), fontScale: fontScale }).catch(function(){});
  }, 350);
}

/* ================= التمرير والخط ================= */
function frameDoc(){
  var f = viewer.querySelector("iframe");
  try{ return f && f.contentDocument ? f.contentDocument : null; }catch(e){ return null; }
}
function currentScroll(){
  var d = frameDoc();
  if(d && d.scrollingElement) return d.scrollingElement.scrollTop || 0;
  return viewer.scrollTop || 0;
}
function scrollToPos(y){
  var d = frameDoc();
  if(d && d.defaultView){ d.defaultView.scrollTo(0, y); }
  else viewer.scrollTop = y;
}
function scrollToEnd(){
  var d = frameDoc();
  if(d && d.scrollingElement){ d.defaultView.scrollTo(0, d.scrollingElement.scrollHeight); }
  else viewer.scrollTop = viewer.scrollHeight;
}
function applyFont(){
  viewer.style.fontSize = (16 * fontScale) + "px";
  Array.prototype.forEach.call(viewer.querySelectorAll(".media-box img"), function(img){
    img.style.width = (fontScale * 100) + "%"; img.style.maxWidth = "none";
  });
  Array.prototype.forEach.call(viewer.querySelectorAll(".pdf-wrap"), function(w){
    w.style.width = (fontScale * 100) + "%";
    w.style.margin = fontScale > 1 ? "0" : "0 auto";
  });
  var d = frameDoc();
  if(d && d.body){ try{ d.body.style.zoom = fontScale; }catch(e){} }
}
viewer.addEventListener("scroll", function(){ if(current) saveMeta(); }, { passive:true });
function watchFrameScroll(){
  var d = frameDoc();
  if(d && d.defaultView){
    d.defaultView.addEventListener("scroll", function(){ if(current) saveMeta(); }, { passive:true });
  }
}

/* ================= فك ZIP محليًا ================= */
function readZipEntries(buf){
  var view = new DataView(buf), bytes = new Uint8Array(buf);
  var eocd = -1;
  for(var i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 22 - 65536); i--){
    if(view.getUint32(i, true) === 0x06054b50){ eocd = i; break; }
  }
  if(eocd < 0) throw new Error("invalid-zip");
  var count = view.getUint16(eocd + 10, true);
  var pos = view.getUint32(eocd + 16, true);
  var dec = new TextDecoder("utf-8");
  var entries = [];
  for(var n = 0; n < count; n++){
    if(view.getUint32(pos, true) !== 0x02014b50) break;
    var method = view.getUint16(pos + 10, true);
    var compSize = view.getUint32(pos + 20, true);
    var size = view.getUint32(pos + 24, true);
    var nameLen = view.getUint16(pos + 28, true);
    var extraLen = view.getUint16(pos + 30, true);
    var commentLen = view.getUint16(pos + 32, true);
    var offset = view.getUint32(pos + 42, true);
    var name = dec.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    // ZIP64: الأحجام الحقيقية في الـ extra field
    var extraStart = pos + 46 + nameLen, extraEnd = extraStart + extraLen, p = extraStart;
    while(p + 4 <= extraEnd){
      var tag = view.getUint16(p, true), len = view.getUint16(p + 2, true);
      if(tag === 0x0001){
        var q = p + 4;
        if(size === 0xFFFFFFFF){ size = Number(view.getBigUint64(q, true)); q += 8; }
        if(compSize === 0xFFFFFFFF){ compSize = Number(view.getBigUint64(q, true)); q += 8; }
        if(offset === 0xFFFFFFFF){ offset = Number(view.getBigUint64(q, true)); }
      }
      p += 4 + len;
    }
    entries.push({ name:name, method:method, compSize:compSize, size:size, offset:offset });
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}
function extractEntry(buf, entry){
  var view = new DataView(buf);
  var pos = entry.offset;
  if(view.getUint32(pos, true) !== 0x04034b50) return Promise.reject(new Error("bad-entry"));
  var nameLen = view.getUint16(pos + 26, true);
  var extraLen = view.getUint16(pos + 28, true);
  var start = pos + 30 + nameLen + extraLen;
  var comp = buf.slice(start, start + entry.compSize);
  if(entry.method === 0) return Promise.resolve(comp);
  if(entry.method === 8){
    if(typeof DecompressionStream === "undefined") return Promise.reject(new Error("no-decompression"));
    var stream = new Blob([comp]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Response(stream).arrayBuffer();
  }
  return Promise.reject(new Error("unsupported-compression"));
}
function zipMap(buf){
  var map = {};
  readZipEntries(buf).forEach(function(e){ map[e.name] = e; });
  return map;
}
function entryText(buf, map, name){
  var e = map[name];
  if(!e) return Promise.resolve(null);
  return extractEntry(buf, e).then(function(ab){ return decodeText(new Uint8Array(ab)); });
}
function decodeText(bytes){
  // ترميز الملف كما هو: UTF-16 (شائع في ملفات نصية عربية من ويندوز) وBOM أولًا
  if(bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE)
    return new TextDecoder("utf-16le").decode(bytes).replace(/^\ufeff/, "");
  if(bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF)
    return new TextDecoder("utf-16be").decode(bytes).replace(/^\ufeff/, "");
  if(bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF)
    return new TextDecoder("utf-8").decode(bytes.subarray(3));
  var text = new TextDecoder("utf-8").decode(bytes);
  var bad = (text.match(/�/g) || []).length;
  if(bad > 3){
    try{
      var alt = new TextDecoder("windows-1256").decode(bytes);
      if(((alt.match(/�/g) || []).length) < bad) return alt;
    }catch(e){}
  }
  return text;
}

/* ================= أدوات XML ومسارات ================= */
function parseXml(text){ return new DOMParser().parseFromString(text, "text/xml"); }
function els(node, local){ return Array.prototype.slice.call(node.getElementsByTagNameNS("*", local)); }
function firstEl(node, local){ var a = els(node, local); return a.length ? a[0] : null; }
function attr(node, local){
  if(!node) return null;
  for(var i = 0; i < node.attributes.length; i++){
    var a = node.attributes[i];
    if(a.localName === local || a.name === local) return a.value;
  }
  return null;
}
function xmlText(node, local){
  return els(node, local).map(function(e){ return e.textContent; }).join("");
}
function normPath(path){
  var parts = String(path || "").replace(/\\/g, "/").split("/");
  var out = [];
  parts.forEach(function(part){
    if(part === "" || part === ".") return;
    if(part === "..") out.pop(); else out.push(part);
  });
  return out.join("/");
}
function dirOf(path){ var i = path.lastIndexOf("/"); return i < 0 ? "" : path.slice(0, i); }
function resolvePath(baseDir, rel){
  var clean = String(rel || "").split("#")[0].split("?")[0];
  try{ clean = decodeURIComponent(clean); }catch(e){}
  if(clean.charAt(0) === "/") return normPath(clean.slice(1));
  return normPath((baseDir ? baseDir + "/" : "") + clean);
}
function relsMap(buf, map, relsName, baseDir){
  return entryText(buf, map, relsName).then(function(text){
    var out = {};
    if(!text) return out;
    els(parseXml(text), "Relationship").forEach(function(r){
      var id = r.getAttribute("Id"), target = r.getAttribute("Target");
      if(id && target) out[id] = resolvePath(baseDir, target);
    });
    return out;
  });
}
function zipImageUrl(buf, map, path){
  var e = map[path];
  if(!e) return Promise.resolve(null);
  return extractEntry(buf, e).then(function(ab){
    return newBlobUrl(new Blob([ab], { type: mimeOf(path) }));
  }).catch(function(){ return null; });
}
function mimeOf(name){
  var ext = extOf(name);
  var table = { jpg:"image/jpeg", jpeg:"image/jpeg", png:"image/png", gif:"image/gif", webp:"image/webp",
    svg:"image/svg+xml", bmp:"image/bmp", avif:"image/avif", mp3:"audio/mpeg", m4a:"audio/mp4",
    ogg:"audio/ogg", opus:"audio/ogg", aac:"audio/aac", flac:"audio/flac", wav:"audio/wav", mp4:"video/mp4", webm:"video/webm", mov:"video/quicktime",
    pdf:"application/pdf", html:"text/html", htm:"text/html", txt:"text/plain" };
  return table[ext] || "application/octet-stream";
}

/* ================= عرض عام ================= */
function showViewer(name, kind){
  current = { name:name, kind:kind };
  hits = []; hitIndex = -1; lastQuery = "";
  $("searchInput").value = ""; $("searchInfo").textContent = "";
  fileNameEl.textContent = name;
  startEl.classList.add("hidden");
  toolbar.classList.remove("hidden");
  viewerWrap.classList.remove("hidden");
  $("changeBtn").classList.remove("hidden");
  viewer.scrollTop = 0;
  if(typeof onShowViewerKind==="function") onShowViewerKind(kind);
}
function showStart(){
  if(typeof exitFs==="function" && typeof isFs==="function" && isFs()) exitFs();
  if(typeof setEditMode==="function") setEditMode(false);
  renderRecent();
  startEl.classList.remove("hidden");
  toolbar.classList.add("hidden");
  viewerWrap.classList.add("hidden");
  $("backBtn").classList.toggle("hidden", !current);
}
function setDocHtml(html){
  viewer.innerHTML = '<div class="doc" dir="auto">' + html + "</div>";
  applyFont();
  restoreScrollSoon();
}
function restoreScrollSoon(){
  if(savedScroll > 0){
    var y = savedScroll;
    setTimeout(function(){ scrollToPos(y); }, 60);
    setTimeout(function(){ scrollToPos(y); }, 450);
  }
}
function showIframe(html, banner){
  viewer.innerHTML = (banner ? '<div class="banner">' + esc(banner) + "</div>" : "") +
    // من غير allow-scripts: أي كود جوه الملف المفتوح ما بيشتغلش ولا يقدر يوصل للتطبيق،
    // وallow-same-origin بس عشان أدوات البحث والتمرير والخط تشتغل على المحتوى.
    '<iframe title="'+esc(t("fileContent"))+'" sandbox="allow-same-origin"></iframe>';
  var frame = viewer.querySelector("iframe");
  if(banner) frame.style.height = "calc(100% - 52px)";
  frame.addEventListener("load", function(){
    applyFont(); watchFrameScroll(); restoreScrollSoon();
  });
  frame.srcdoc = html;
}

/* ================= HTML ومجلد المحادثة ================= */
// تنضيف أي HTML جاي من ملف: شيل السكربتات والأحداث والروابط الخطرة،
// وامنع التحميل التلقائي من النت عشان الملف يفضل خاص وعلى الموبايل بس.
function sanitizeDoc(doc){
  var blocked = 0;
  Array.prototype.forEach.call(
    doc.querySelectorAll("script,iframe,object,embed,form,base,link[rel='import']"),
    function(el){ el.remove(); });
  Array.prototype.forEach.call(doc.querySelectorAll("meta[http-equiv]"), function(el){
    if(/refresh/i.test(el.getAttribute("http-equiv") || "")) el.remove();
  });
  Array.prototype.forEach.call(doc.querySelectorAll("style"), function(el){
    el.textContent = el.textContent.replace(/@import[^;]+;/gi, "")
      .replace(/url\(\s*(['"]?)(https?:)?\/\/[^)]*\)/gi, "none");
  });
  Array.prototype.forEach.call(doc.querySelectorAll("*"), function(el){
    Array.prototype.slice.call(el.attributes || []).forEach(function(a){
      var name = a.name.toLowerCase(), val = (a.value || "").trim();
      var compact = val.replace(/[\t\n\r]/g, "");
      if(name.indexOf("on") === 0 || name === "ping"){ el.removeAttribute(a.name); return; }
      if(name === "style"){
        el.setAttribute(a.name, val.replace(/url\(\s*(['"]?)(https?:)?\/\/[^)]*\)/gi, "none")
          .replace(/expression\s*\([^)]*\)/gi, ""));
        return;
      }
      if(["href","src","xlink:href","action","formaction","poster","background","cite"].indexOf(name) >= 0 &&
         /^(javascript:|vbscript:|data:text\/html)/i.test(compact)){ el.removeAttribute(a.name); return; }
      // تحميل تلقائي من بره (صور/صوت/فيديو/ستايل) يتمنع؛ اللينكات العادية تفضل لاختيارك
      var autoLoad = /^(IMG|VIDEO|AUDIO|SOURCE|TRACK|LINK|INPUT)$/.test(el.tagName) &&
                     (name === "src" || name === "href" || name === "poster");
      if(autoLoad && /^(https?:)?\/\//i.test(val)){ el.removeAttribute(a.name); blocked++; }
    });
  });
  return blocked;
}
function rewriteHtml(html, fileMap, baseDir){
  // fileMap: مسار مُطبَّع -> File ; بيرجع {html, missing, blocked}
  var doc = new DOMParser().parseFromString(html, "text/html");
  var baseEl = doc.querySelector("base[href]");
  if(baseEl && !/^(https?:)?\/\//i.test(baseEl.getAttribute("href") || "")){
    baseDir = resolvePath(baseDir || "", baseEl.getAttribute("href"));
  }
  var blocked = sanitizeDoc(doc);
  var missing = 0;
  var urlCache = {};
  function lookup(rel){
    if(!rel) return null;
    var r = String(rel).trim();
    if(!r || r.charAt(0) === "#" || /^(https?:|data:|blob:|mailto:|tel:|javascript:)/i.test(r)) return null;
    var path = resolvePath(baseDir, r);
    var file = fileMap[path] || fileMap[path.toLowerCase()] ||
      fileMap[path.split("/").pop()] || fileMap[path.split("/").pop().toLowerCase()];
    if(!file){ missing++; return null; }
    if(!urlCache[path]) urlCache[path] = newBlobUrl(file);
    return urlCache[path];
  }
  ["src","href","poster","data-src","data-original","background"].forEach(function(a){
    Array.prototype.forEach.call(doc.querySelectorAll("[" + a + "]"), function(el){
      var url = lookup(el.getAttribute(a));
      if(url) el.setAttribute(a, url);
    });
  });
  Array.prototype.forEach.call(doc.querySelectorAll("[srcset]"), function(el){
    var parts = el.getAttribute("srcset").split(",").map(function(part){
      var bits = part.trim().split(/\s+/);
      var url = lookup(bits[0]);
      if(url) bits[0] = url;
      return bits.join(" ");
    });
    el.setAttribute("srcset", parts.join(", "));
  });
  function fixCss(css){
    css = css.replace(/@import[^;]+;/gi, "");
    return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, function(m, q, rel){
      if(/^(https?:)?\/\//i.test(rel.trim())){ blocked++; return "none"; }
      var url = lookup(rel);
      return url ? "url(" + url + ")" : m;
    });
  }
  Array.prototype.forEach.call(doc.querySelectorAll("style"), function(el){ el.textContent = fixCss(el.textContent); });
  Array.prototype.forEach.call(doc.querySelectorAll("[style]"), function(el){
    el.setAttribute("style", fixCss(el.getAttribute("style")));
  });
  return { html:"<!doctype html>\n" + doc.documentElement.outerHTML, missing:missing, blocked:blocked };
}

function openHtmlText(html, name, fileMap, baseDir){
  showViewer(name, "iframe");
  var out = rewriteHtml(html, fileMap || {}, baseDir || "");
  var banner = "";
  if(out.missing > 0 && !fileMap){
    banner = t("missingHtml");
  } else if(out.missing > 0){
    banner = t("missingCount",{n:out.missing});
  }
  if(out.blocked > 0){
    banner = (banner ? banner + " " : "") +
      t("blocked",{n:out.blocked});
  }
  showIframe(out.html, banner);
}

function openFolder(items, save){
  // items: [{file, path}]
  if(!items.length){ setStatus(t("folderEmpty")); return; }
  var fileMap = {};
  items.forEach(function(it){
    var p = normPath(it.path);
    fileMap[p] = it.file;
    fileMap[p.toLowerCase()] = it.file;
    var base = p.split("/").pop();
    if(!fileMap[base]) fileMap[base] = it.file;
    if(!fileMap[base.toLowerCase()]) fileMap[base.toLowerCase()] = it.file;
  });
  var htmls = items.filter(function(it){ return /^(html?|xhtml)$/.test(extOf(it.path)); });
  var indexes = htmls.filter(function(it){ return /(^|\/)index\.html?$/i.test(it.path); });
  indexes.sort(function(a, b){ return a.path.split("/").length - b.path.split("/").length; });
  var chosen = indexes[0] || (htmls.length === 1 ? htmls[0] : null);
  var folderName = (items[0].path.split("/")[0] || t("folder"));
  if(save !== false) saveLast({ kind:"folder", items:items, name:folderName });
  if(chosen){
    setStatus(t("openingChat"));
    chosen.file.arrayBuffer().then(function(ab){
      var html = decodeText(new Uint8Array(ab));
      openHtmlText(html, chosen.path, fileMap, dirOf(normPath(chosen.path)));
      setStatus("");
    }).catch(function(){ setStatus(t("chatFail")); });
  } else {
    // مفيش index.html: اعرض ملفات المجلد واختار منها
    showViewer(folderName, "doc");
    var list = items.slice().sort(function(a, b){ return a.path.localeCompare(b.path); });
    viewer.innerHTML = '<div class="file-list"><p style="margin:0;font-weight:700">'+esc(t("noIndex"))+'</p>' +
      list.map(function(it, i){
        return '<button type="button" data-i="' + i + '"><span class="fname">' + esc(it.path) +
          '</span><span class="fsize">' + fmtSize(it.file.size) + "</span></button>";
      }).join("") + "</div>";
    Array.prototype.forEach.call(viewer.querySelectorAll("button[data-i]"), function(btn){
      btn.addEventListener("click", function(){
        var it = list[Number(btn.getAttribute("data-i"))];
        savedScroll = 0;
        if(/^(html?|xhtml)$/.test(extOf(it.path))){
          it.file.arrayBuffer().then(function(ab){
            openHtmlText(decodeText(new Uint8Array(ab)), it.path, fileMap, dirOf(normPath(it.path)));
          });
        } else {
          openFile(it.file, false);
        }
      });
    });
  }
}

/* ================= صيغ المستندات ================= */
function docxRunHtml(r, rels, buf, map, jobs){
  var rPr = null;
  Array.prototype.forEach.call(r.children, function(c){ if(c.localName === "rPr") rPr = c; });
  function on(name){
    if(!rPr) return false;
    var el = null;
    Array.prototype.forEach.call(rPr.children, function(c){ if(c.localName === name) el = c; });
    if(!el) return false;
    var v = attr(el, "val");
    return v === null || !/^(0|false|off|none)$/i.test(v);
  }
  var inner = "";
  // المحتوى بترتيبه داخل الـrun بالظبط: نص/تاب/سطر/صورة
  (function walk(node){
    Array.prototype.forEach.call(node.childNodes, function(c){
      if(c.nodeType !== 1) return;
      var ln = c.localName;
      if(ln === "t") inner += esc(c.textContent);
      else if(ln === "tab") inner += "\t";
      else if(ln === "br" || ln === "cr") inner += "<br>";
      else if(ln === "blip"){
        var embed = attr(c, "embed");
        if(embed && rels[embed]){
          var marker = "%%IMG" + jobs.length + "%%";
          inner += marker;
          jobs.push(zipImageUrl(buf, map, rels[embed]).then(function(url){
            return { marker:marker, html: url ? '<img src="' + url + '" alt="">' : "" };
          }));
        }
      }
      else if(ln === "Fallback" || ln === "rPr" || ln === "instrText") return;
      else walk(c);
    });
  })(r);
  if(!inner) return "";
  var styles = [];
  if(rPr){
    var color = null, sz = null, vert = null;
    Array.prototype.forEach.call(rPr.children, function(c){
      if(c.localName === "color") color = attr(c, "val");
      if(c.localName === "sz") sz = Number(attr(c, "val"));
      if(c.localName === "vertAlign") vert = attr(c, "val");
    });
    if(color && /^[0-9a-fA-F]{6}$/.test(color) && color.toLowerCase() !== "000000")
      styles.push("color:#" + color);
    if(sz && sz > 0) styles.push("font-size:" + Math.min(3, Math.max(.6, sz / 24)).toFixed(2) + "em");
    if(vert === "superscript") inner = "<sup>" + inner + "</sup>";
    if(vert === "subscript") inner = "<sub>" + inner + "</sub>";
  }
  if(on("strike") || on("dstrike")) inner = "<s>" + inner + "</s>";
  if(on("u")) inner = "<u>" + inner + "</u>";
  if(on("i") || on("iCs")) inner = "<em>" + inner + "</em>";
  if(on("b") || on("bCs")) inner = "<strong>" + inner + "</strong>";
  if(styles.length) inner = '<span style="' + styles.join(";") + '">' + inner + "</span>";
  return inner;
}
function paraHtml(p, rels, buf, map, ctx){
  var pPr = null;
  Array.prototype.forEach.call(p.children, function(c){ if(c.localName === "pPr") pPr = c; });
  var style = "", align = "", numId = null, ilvl = 0;
  if(pPr) Array.prototype.forEach.call(pPr.children, function(c){
    if(c.localName === "pStyle") style = attr(c, "val") || "";
    if(c.localName === "jc") align = attr(c, "val") || "";
    if(c.localName === "numPr") Array.prototype.forEach.call(c.children, function(n){
      if(n.localName === "numId") numId = attr(n, "val");
      if(n.localName === "ilvl") ilvl = Number(attr(n, "val")) || 0;
    });
  });
  var jobs = [], inner = "";
  (function walk(node){
    Array.prototype.forEach.call(node.childNodes, function(c){
      if(c.nodeType !== 1) return;
      var ln = c.localName;
      if(ln === "pPr" || ln === "bookmarkStart" || ln === "bookmarkEnd" ||
         ln === "proofErr" || ln === "commentRangeStart" || ln === "commentRangeEnd" ||
         ln === "del" || ln === "Fallback") return;
      if(ln === "r"){ inner += docxRunHtml(c, rels, buf, map, jobs); return; }
      walk(c);   // hyperlink/smartTag/ins وغيرها: محتواها بترتيبه
    });
  })(p);
  if(numId === null && ctx && ctx.styles && style){
    var seen = {}, sid = style;
    while(sid && ctx.styles[sid] && !seen[sid]){
      seen[sid] = true;
      if(ctx.styles[sid].numId !== null && ctx.styles[sid].numId !== undefined){
        numId = ctx.styles[sid].numId; ilvl = ctx.styles[sid].ilvl || 0; break;
      }
      sid = ctx.styles[sid].basedOn;
    }
  }
  var prefix = "";
  if(numId !== null && ctx && ctx.numbering){
    var fmt = ctx.numbering[numId + ":" + ilvl] || ctx.numbering[numId + ":0"] || "bullet";
    var indent = "";
    for(var k = 0; k < ilvl; k++) indent += "&nbsp;&nbsp;&nbsp;&nbsp;";
    if(fmt === "bullet") prefix = indent + "•&nbsp;";
    else {
      var key = numId + ":" + ilvl;
      ctx.counters[key] = (ctx.counters[key] || 0) + 1;
      prefix = indent + ctx.counters[key] + ".&nbsp;";
    }
  }
  return Promise.all(jobs).then(function(reps){
    reps.forEach(function(r){ inner = inner.split(r.marker).join(r.html); });
    if(!inner.trim() && inner.indexOf("<img") < 0) return "";
    var alignStyle = align === "center" ? ' style="text-align:center"'
      : align === "right" || align === "end" ? ' style="text-align:end"'
      : align === "both" || align === "distribute" ? ' style="text-align:justify"' : "";
    var h = /heading\s*([1-6])/i.exec(style) || /عنوان\s*([1-6])/.exec(style);
    if(h) return "<h" + h[1] + ' dir="auto"' + alignStyle + ">" + prefix + inner + "</h" + h[1] + ">";
    if(/^title$/i.test(style)) return '<h1 dir="auto"' + alignStyle + ">" + inner + "</h1>";
    if(/quote/i.test(style)) return '<blockquote dir="auto"' + alignStyle + ">" + prefix + inner + "</blockquote>";
    return '<p dir="auto"' + alignStyle + ">" + prefix + inner + "</p>";
  });
}
function docxNumbering(text){
  var out = {};
  if(!text) return out;
  var doc = parseXml(text), abstracts = {};
  els(doc, "abstractNum").forEach(function(ab){
    var id = attr(ab, "abstractNumId"), levels = {};
    Array.prototype.forEach.call(ab.children, function(lvl){
      if(lvl.localName !== "lvl") return;
      var fmt = firstEl(lvl, "numFmt");
      levels[attr(lvl, "ilvl") || "0"] = fmt ? (attr(fmt, "val") || "bullet") : "bullet";
    });
    abstracts[id] = levels;
  });
  els(doc, "num").forEach(function(num){
    var abs = firstEl(num, "abstractNumId");
    var levels = abs ? abstracts[attr(abs, "val")] : null;
    if(!levels) return;
    Object.keys(levels).forEach(function(l){ out[attr(num, "numId") + ":" + l] = levels[l]; });
  });
  return out;
}
function docxTableHtml(tbl, rels, buf, map, ctx){
  var rows = [];
  Array.prototype.forEach.call(tbl.children, function(tr){
    if(tr.localName !== "tr") return;
    var cells = [];
    Array.prototype.forEach.call(tr.children, function(tc){
      if(tc.localName !== "tc") return;
      var span = 1, vMerge = null;
      var tcPr = null;
      Array.prototype.forEach.call(tc.children, function(c){ if(c.localName === "tcPr") tcPr = c; });
      if(tcPr) Array.prototype.forEach.call(tcPr.children, function(c){
        if(c.localName === "gridSpan") span = Number(attr(c, "val")) || 1;
        if(c.localName === "vMerge") vMerge = attr(c, "val") || "continue";
      });
      if(vMerge && vMerge !== "restart") return;   // خلية مدمجة رأسيًا: محتواها في الخلية الأصلية
      var jobs = [];
      Array.prototype.forEach.call(tc.children, function(node){
        if(node.localName === "p") jobs.push(paraHtml(node, rels, buf, map, ctx));
        else if(node.localName === "tbl") jobs.push(docxTableHtml(node, rels, buf, map, ctx));
      });
      cells.push(Promise.all(jobs).then(function(ps){
        return "<td" + (span > 1 ? ' colspan="' + span + '"' : "") + ">" + ps.join("") + "</td>";
      }));
    });
    rows.push(Promise.all(cells).then(function(cs){ return "<tr>" + cs.join("") + "</tr>"; }));
  });
  return Promise.all(rows).then(function(rs){ return '<table dir="auto">' + rs.join("") + "</table>"; });
}
function docxStyles(text){
  var out = {};
  if(!text) return out;
  els(parseXml(text), "style").forEach(function(st){
    var id = attr(st, "styleId");
    if(!id) return;
    var based = firstEl(st, "basedOn");
    var numId = null, ilvl = 0;
    var pPr = null;
    Array.prototype.forEach.call(st.children, function(c){ if(c.localName === "pPr") pPr = c; });
    if(pPr){
      var numPr = firstEl(pPr, "numPr");
      if(numPr) Array.prototype.forEach.call(numPr.children, function(n){
        if(n.localName === "numId") numId = attr(n, "val");
        if(n.localName === "ilvl") ilvl = Number(attr(n, "val")) || 0;
      });
    }
    out[id] = { basedOn: based ? attr(based, "val") : null, numId: numId, ilvl: ilvl };
  });
  return out;
}
function openDocx(buf, name){
  var map = zipMap(buf);
  return Promise.all([
    entryText(buf, map, "word/document.xml"),
    relsMap(buf, map, "word/_rels/document.xml.rels", "word"),
    entryText(buf, map, "word/numbering.xml"),
    entryText(buf, map, "word/styles.xml")
  ]).then(function(res){
    if(!res[0]) throw new Error("docx");
    var body = firstEl(parseXml(res[0]), "body");
    var ctx = { numbering: docxNumbering(res[2]), styles: docxStyles(res[3]), counters: {} };
    var jobs = [];
    Array.prototype.forEach.call(body.children, function(node){
      if(node.localName === "p") jobs.push(paraHtml(node, res[1], buf, map, ctx));
      else if(node.localName === "tbl") jobs.push(docxTableHtml(node, res[1], buf, map, ctx));
    });
    return Promise.all(jobs);
  }).then(function(parts){
    showViewer(name, "doc");
    setDocHtml(parts.join("") || "<p>"+esc(t("docEmpty"))+"</p>");
  });
}

function colIndex(ref){
  var letters = /^[A-Z]+/.exec(ref || "");
  if(!letters) return 0;
  var n = 0;
  for(var i = 0; i < letters[0].length; i++) n = n * 26 + (letters[0].charCodeAt(i) - 64);
  return n - 1;
}
function xlsxSharedText(si){
  var out = "";
  (function walk(node){
    Array.prototype.forEach.call(node.childNodes, function(c){
      if(c.nodeType !== 1) return;
      if(c.localName === "rPh") return;   // نطق صوتي مكرر، ليس من محتوى الخلية
      if(c.localName === "t") out += c.textContent;
      else walk(c);
    });
  })(si);
  return out;
}
function xlsxFormatValue(raw, fmtId, customFmts){
  var num = Number(raw);
  if(raw === "" || raw === null || !isFinite(num)) return raw;
  var fmt = customFmts[fmtId] || "";
  var isPercent = fmtId === 9 || fmtId === 10 || /%/.test(fmt);
  if(isPercent){
    var pct = Math.round(num * 10000) / 100;
    return pct + "%";
  }
  var dateIds = [14,15,16,17,18,19,20,21,22,27,28,29,30,31,32,33,34,35,36,45,46,47,50,57];
  var fmtClean = fmt.replace(/"[^"]*"/g, "").replace(/\[[^\]]*\]/g, "");
  var looksDate = dateIds.indexOf(fmtId) >= 0 ||
    (/[ymd]/i.test(fmtClean) && /[-/]/.test(fmtClean)) ||
    (/h/i.test(fmtClean) && /:/.test(fmtClean));
  if(looksDate && num >= 0 && num < 2958466){
    var ms = Math.round((num - 25569) * 86400000);   // أيام إكسل منذ 1899-12-30
    var d = new Date(ms);
    function pad(x){ return (x < 10 ? "0" : "") + x; }
    var datePart = d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
    var timePart = pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes());
    var hasTime = num % 1 !== 0 || /h/i.test(fmtClean) || [18,19,20,21,45,46,47].indexOf(fmtId) >= 0;
    var dateOnly = num >= 1;
    if(dateOnly && hasTime) return datePart + " " + timePart;
    if(dateOnly) return datePart;
    return timePart;
  }
  return raw;
}
function openXlsx(buf, name){
  var map = zipMap(buf);
  return Promise.all([
    entryText(buf, map, "xl/workbook.xml"),
    relsMap(buf, map, "xl/_rels/workbook.xml.rels", "xl"),
    entryText(buf, map, "xl/sharedStrings.xml"),
    entryText(buf, map, "xl/styles.xml")
  ]).then(function(res){
    if(!res[0]) throw new Error("xlsx");
    var shared = [];
    if(res[2]) els(parseXml(res[2]), "si").forEach(function(si){ shared.push(xlsxSharedText(si)); });
    var customFmts = {}, xfFmtIds = [];
    if(res[3]){
      var styles = parseXml(res[3]);
      els(styles, "numFmt").forEach(function(f){
        customFmts[Number(f.getAttribute("numFmtId"))] = f.getAttribute("formatCode") || "";
      });
      var cellXfs = firstEl(styles, "cellXfs");
      if(cellXfs) Array.prototype.forEach.call(cellXfs.children, function(xf){
        xfFmtIds.push(Number(xf.getAttribute("numFmtId")) || 0);
      });
    }
    var sheets = els(parseXml(res[0]), "sheet").map(function(sh){
      return { name:sh.getAttribute("name") || t("sheet"), path:res[1][attr(sh, "id")] };
    }).filter(function(sh){ return sh.path && map[sh.path]; });
    if(!sheets.length) throw new Error("xlsx");
    return Promise.all(sheets.map(function(sheet){
      return entryText(buf, map, sheet.path).then(function(text){
        var doc = parseXml(text);
        var merges = {}, covered = {};
        els(doc, "mergeCell").forEach(function(mc){
          var ref = mc.getAttribute("ref") || "";
          var m = /^([A-Z]+)(\d+):([A-Z]+)(\d+)$/.exec(ref);
          if(!m) return;
          merges[m[1] + m[2]] = { cols: colIndex(m[3]) - colIndex(m[1]) + 1,
                                   rows: Number(m[4]) - Number(m[2]) + 1 };
          for(var r = Number(m[2]); r <= Number(m[4]); r++)
            for(var c = colIndex(m[1]); c <= colIndex(m[3]); c++)
              if(!(r === Number(m[2]) && c === colIndex(m[1]))) covered[c + ":" + r] = true;
        });
        var rowsHtml = els(doc, "row").map(function(row){
          var rowNo = Number(row.getAttribute("r")) || 0;
          var cells = [];
          els(row, "c").forEach(function(c){
            var ref = c.getAttribute("r") || "";
            var idx = colIndex(ref);
            var cellRow = Number((/\d+/.exec(ref) || [rowNo])[0]);
            if(covered[idx + ":" + cellRow]) { cells[idx] = null; return; }
            var type = c.getAttribute("t");
            var val = "";
            if(type === "s"){ var v = firstEl(c, "v"); val = v ? (shared[Number(v.textContent)] || "") : ""; }
            else if(type === "inlineStr"){ val = xlsxSharedText(c); }
            else if(type === "b"){ var bv = firstEl(c, "v"); val = bv && bv.textContent === "1" ? t("yes") : t("no"); }
            else {
              var vv = firstEl(c, "v");
              if(vv){
                var sIdx = c.getAttribute("s");
                var fmtId = sIdx !== null ? (xfFmtIds[Number(sIdx)] || 0) : 0;
                val = type === "str" || type === "e" ? vv.textContent
                    : xlsxFormatValue(vv.textContent, fmtId, customFmts);
              } else {
                var f = firstEl(c, "f");
                val = f ? "=" + f.textContent : xlsxSharedText(c);
              }
            }
            var merge = merges[ref];
            cells[idx] = { val: val, cols: merge ? merge.cols : 1, rows: merge ? merge.rows : 1 };
          });
          var max = cells.length, tds = "";
          for(var i = 0; i < max; i++){
            if(cells[i] === null) continue;
            var cell = cells[i] || { val:"", cols:1, rows:1 };
            tds += "<td" + (cell.cols > 1 ? ' colspan="' + cell.cols + '"' : "") +
                   (cell.rows > 1 ? ' rowspan="' + cell.rows + '"' : "") + ">" +
                   esc(cell.val) + "</td>";
          }
          return "<tr>" + tds + "</tr>";
        }).join("");
        return '<h2 dir="auto">' + esc(sheet.name) + '</h2><table dir="auto">' + rowsHtml + "</table>";
      });
    }));
  }).then(function(parts){
    showViewer(name, "doc");
    setDocHtml(parts.join(""));
  });
}

function pptxParaHtml(p){
  var inner = "";
  Array.prototype.forEach.call(p.children, function(node){
    if(node.localName === "r" || node.localName === "fld"){
      var rPr = null, text = "";
      Array.prototype.forEach.call(node.children, function(c){
        if(c.localName === "rPr") rPr = c;
        if(c.localName === "t") text += c.textContent;
      });
      var html = esc(text);
      if(rPr){
        if(rPr.getAttribute("i") === "1") html = "<em>" + html + "</em>";
        if(rPr.getAttribute("b") === "1") html = "<strong>" + html + "</strong>";
        var sz = Number(rPr.getAttribute("sz"));
        if(sz > 0) html = '<span style="font-size:' +
          Math.min(2.6, Math.max(.7, sz / 1800)).toFixed(2) + 'em">' + html + "</span>";
      }
      inner += html;
    } else if(node.localName === "br") inner += "<br>";
  });
  if(!inner.trim()) return "";
  var pPr = null;
  Array.prototype.forEach.call(p.children, function(c){ if(c.localName === "pPr") pPr = c; });
  var bullet = "";
  if(pPr && firstEl(pPr, "buChar")) bullet = "•&nbsp;";
  var lvl = pPr ? (Number(pPr.getAttribute("lvl")) || 0) : 0;
  var indent = "";
  for(var k = 0; k < lvl; k++) indent += "&nbsp;&nbsp;&nbsp;&nbsp;";
  return '<p dir="auto">' + indent + bullet + inner + "</p>";
}
function pptxShapeHtml(node, rels, buf, map){
  var jobs = [];
  (function walk(n){
    Array.prototype.forEach.call(n.children, function(c){
      var ln = c.localName;
      if(ln === "sp"){
        var txBody = firstEl(c, "txBody");
        if(txBody) Array.prototype.forEach.call(txBody.children, function(p){
          if(p.localName === "p") jobs.push(Promise.resolve(pptxParaHtml(p)));
        });
      } else if(ln === "pic"){
        var blip = firstEl(c, "blip");
        var embed = blip ? attr(blip, "embed") : null;
        if(embed && rels[embed]) jobs.push(zipImageUrl(buf, map, rels[embed]).then(function(url){
          return url ? '<img src="' + url + '" alt="">' : "";
        }));
      } else if(ln === "graphicFrame"){
        var tbl = firstEl(c, "tbl");
        if(tbl){
          var rows = [];
          Array.prototype.forEach.call(tbl.children, function(tr){
            if(tr.localName !== "tr") return;
            var cells = [];
            Array.prototype.forEach.call(tr.children, function(tc){
              if(tc.localName !== "tc") return;
              var ps = els(tc, "p").map(pptxParaHtml).join("");
              cells.push("<td>" + ps + "</td>");
            });
            rows.push("<tr>" + cells.join("") + "</tr>");
          });
          jobs.push(Promise.resolve('<table dir="auto">' + rows.join("") + "</table>"));
        } else walk(c);
      } else if(ln === "grpSp") walk(c);
    });
  })(node);
  return Promise.all(jobs).then(function(parts){ return parts.join(""); });
}
function openPptx(buf, name){
  var map = zipMap(buf);
  // ترتيب الشرائح الحقيقي من presentation.xml، لا من أرقام أسماء الملفات
  return Promise.all([
    entryText(buf, map, "ppt/presentation.xml"),
    relsMap(buf, map, "ppt/_rels/presentation.xml.rels", "ppt")
  ]).then(function(res){
    var slides = [];
    if(res[0]){
      var lst = firstEl(parseXml(res[0]), "sldIdLst");
      if(lst) Array.prototype.forEach.call(lst.children, function(idEl){
        var path = res[1][attr(idEl, "id")];
        if(path && map[path]) slides.push(path);
      });
    }
    if(!slides.length){
      slides = Object.keys(map).filter(function(p){ return /^ppt\/slides\/slide\d+\.xml$/.test(p); })
        .sort(function(a, b){ return Number(/\d+/.exec(a.split("/").pop())[0]) - Number(/\d+/.exec(b.split("/").pop())[0]); });
    }
    if(!slides.length) throw new Error("pptx");
    return Promise.all(slides.map(function(path, i){
      var relsName = "ppt/slides/_rels/" + path.split("/").pop() + ".rels";
      return Promise.all([entryText(buf, map, path), relsMap(buf, map, relsName, "ppt/slides")])
        .then(function(r){
          var doc = parseXml(r[0]);
          var spTree = firstEl(doc, "spTree");
          var body = spTree ? pptxShapeHtml(spTree, r[1], buf, map)
            : Promise.resolve(els(doc, "p").map(pptxParaHtml).join(""));
          return body.then(function(html){
            return '<div class="slide"><h3>' + esc(t("slide",{n:i+1})) + "</h3>" + html + "</div>";
          });
        });
    }));
  }).then(function(parts){
    showViewer(name, "doc");
    setDocHtml(parts.join(""));
  });
}

function openEpub(buf, name){
  var map = zipMap(buf);
  return entryText(buf, map, "META-INF/container.xml").then(function(container){
    if(!container) throw new Error("epub");
    var root = firstEl(parseXml(container), "rootfile");
    var opfPath = root && root.getAttribute("full-path");
    if(!opfPath || !map[opfPath]) throw new Error("epub");
    var opfDir = dirOf(opfPath);
    return entryText(buf, map, opfPath).then(function(opfText){
      var opf = parseXml(opfText);
      var langEl = firstEl(opf, "language");
      var bookLang = langEl ? (langEl.textContent || "").trim().toLowerCase() : "";
      var manifest = {};
      els(opf, "item").forEach(function(item){
        manifest[item.getAttribute("id")] = resolvePath(opfDir, item.getAttribute("href") || "");
      });
      var spine = els(opf, "itemref").map(function(r){ return manifest[r.getAttribute("idref")]; })
        .filter(function(p){ return p && map[p]; });
      if(!spine.length) throw new Error("epub");
      return Promise.all(spine.map(function(path){
        return entryText(buf, map, path).then(function(text){
          var doc = new DOMParser().parseFromString(text, "text/html");
          sanitizeDoc(doc); // شيل سكربتات/أحداث/روابط خطرة قبل العرض في الـ iframe المعزول
          var jobs = [];
          Array.prototype.forEach.call(doc.querySelectorAll("img[src],image"), function(img){
            var src = img.getAttribute("src") || attr(img, "href");
            if(!src) return;
            var imgPath = resolvePath(dirOf(path), src);
            jobs.push(zipImageUrl(buf, map, imgPath).then(function(url){
              if(!url) return;
              if(img.tagName.toLowerCase() === "img") img.setAttribute("src", url);
              else { img.setAttribute("href", url); img.setAttribute("xlink:href", url); }
            }));
          });
          // روابط داخلية لملفات الفصول لا تعمل داخل العارض؛ النص يبقى كما هو
          Array.prototype.forEach.call(doc.querySelectorAll("a[href]"), function(a){
            var href = a.getAttribute("href") || "";
            if(href && href.charAt(0) !== "#" && !/^(https?:|mailto:)/i.test(href))
              a.removeAttribute("href");
          });
          var headStyles = "";
          Array.prototype.forEach.call(doc.querySelectorAll("head style"), function(st){
            headStyles += "<style>" + st.textContent.replace(/@import[^;]+;/gi, "") + "</style>";
          });
          return Promise.all(jobs).then(function(){
            return "<section>" + headStyles + (doc.body ? doc.body.innerHTML : "") + "</section><hr>";
          });
        });
      })).then(function(chapters){ chapters.__lang = bookLang; return chapters; });
    });
  }).then(function(chapters){
    // مرور تنضيف تاني على الكتاب كله، وبعدين العرض في iframe معزول من غير سكربتات
    // (showIframe) — محتوى EPUB عمره ما بيتحط في صفحة التطبيق نفسها.
    // اتجاه الكتاب ولغته من بياناته هو، لا مفروضين عليه.
    var lang = (chapters && chapters.__lang) || "";
    var rtl = /^(ar|ur|fa|he|yi|ps|sd|ug)(-|$)/.test(lang);
    var bookDoc = new DOMParser().parseFromString(
      "<!doctype html><html><head></head><body>" + chapters.join("") + "</body></html>", "text/html");
    sanitizeDoc(bookDoc);
    showViewer(name, "iframe");
    showIframe('<!doctype html><html lang="' + esc(lang || curLang) + '" dir="' + (rtl ? "rtl" : "ltr") +
      '"><head><meta charset="utf-8">' +
      "<style>body{font-family:system-ui,Tahoma,sans-serif;line-height:1.9;padding:18px;font-size:17px}" +
      "img{max-width:100%;height:auto}</style></head><body>" + bookDoc.body.innerHTML + "</body></html>", "");
  });
}


/* ================= محادثة واتساب من ملف مضغوط ================= */
// بيقرأ _chat.txt أو WhatsApp Chat.txt جوه الـ ZIP ويرتب الرسائل زي ما هي،
// والصور والصوت والفيديو والاستيكر في مكانهم بالظبط.
var WA_START_IOS = /^\[(\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}),?\s+([^\]]{3,30})\]\s*(.*)$/;
var WA_START_AND = /^(\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AaPp]\.?[Mm]\.?|ص|م)?)\s*[-–—]\s*(.*)$/;
function waDigits(s){
  return String(s).replace(/[٠-٩]/g, function(c){ return "٠١٢٣٤٥٦٧٨٩".indexOf(c); })
                  .replace(/[۰-۹]/g, function(c){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(c); });
}
function waAttachment(text){
  var m = /<attached:\s*([^>]+)>/i.exec(text) || /<مرفق:\s*([^>]+)>/i.exec(text);
  if(m) return { file:m[1].trim(), rest:text.replace(m[0], "").trim() };
  m = /^(.+\.[A-Za-z0-9]{2,6})\s*\((?:file attached|تم إرفاق الملف|الملف مرفق|archivo adjunto|arquivo anexado|fichier joint)\)\s*([\s\S]*)$/i.exec(text.trim());
  if(m) return { file:m[1].trim(), rest:(m[2] || "").trim() };
  return null;
}
function parseWhatsApp(raw){
  var lines = String(raw || "").replace(/^\ufeff/, "").split(/\r?\n/);
  var msgs = [], cur = null;
  lines.forEach(function(line){
    var clean = waDigits(line).replace(/[\u200e\u200f\u202a-\u202e]/g, "");
    var m = WA_START_IOS.exec(clean) || WA_START_AND.exec(clean);
    if(m){
      var rest = m[3] || "";
      var sep = rest.indexOf(": ");
      cur = { date:m[1], time:String(m[2]).trim(), sender:null, text:"", file:null };
      if(sep > 0 && sep < 80){ cur.sender = rest.slice(0, sep).trim(); cur.text = rest.slice(sep + 2); }
      else { cur.text = rest; }
      msgs.push(cur);
    } else if(cur){
      cur.text += "\n" + clean;
    }
  });
  msgs.forEach(function(msg){
    var att = waAttachment(msg.text);
    if(att){ msg.file = att.file; msg.text = att.rest; }
    msg.text = msg.text
      .replace(/<This message was edited>/gi, "")
      .replace(/<تم تعديل هذه الرسالة>/g, "").trim();
  });
  return msgs;
}
function waTextHtml(text){
  var html = esc(text);
  html = html.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  html = html.replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>")
             .replace(/_([^_\n]+)_/g, "<em>$1</em>")
             .replace(/~([^~\n]+)~/g, "<s>$1</s>");
  return html;
}
var waObserver = null;
function renderWhatsApp(msgs, title, buf, entryByBase){
  showViewer(title, "doc");
  var senders = [];
  msgs.forEach(function(m){ if(m.sender && senders.indexOf(m.sender) < 0) senders.push(m.sender); });
  var colors = ["#075a86","#b26a00","#1e7d46","#7b3fa0","#b3261e","#0b7a85"];
  var mediaCount = msgs.filter(function(m){ return m.file; }).length;
  var html = '<div class="wa-wrap"><div class="wa-head"><b>' + esc(title) + "</b><span>" +
    esc(t("messages",{n:msgs.length})) + (mediaCount ? " • " + esc(t("media",{n:mediaCount})) : "") + "</span></div>";
  var lastDate = "";
  msgs.forEach(function(m){
    if(m.date !== lastDate){
      lastDate = m.date;
      html += '<div class="wa-date"><span>' + esc(m.date) + "</span></div>";
    }
    if(!m.sender){
      if(m.text) html += '<div class="wa-system"><span>' + waTextHtml(m.text) + "</span></div>";
      return;
    }
    var idx = senders.indexOf(m.sender);
    var side = idx % 2 === 0 ? "side-a" : "side-b";
    html += '<div class="wa-row ' + side + '"><div class="wa-bubble">';
    if(senders.length > 1)
      html += '<span class="wa-sender" style="color:' + colors[idx % colors.length] + '">' + esc(m.sender) + "</span>";
    if(m.file){
      var base = m.file.split("/").pop();
      var entry = entryByBase ? entryByBase[base.toLowerCase()] : null;
      html += '<div class="wa-media" data-entry="' + esc(entry ? entry.name : "") +
        '" data-file="' + esc(base) + '"><div class="loading">⏳ ' + esc(base) + "</div></div>";
    }
    if(m.text){
      var omitted = /^<(Media omitted|وسائط محذوفة|تم حذف الوسائط)>$/i.test(m.text) ||
                    /^(image|video|audio|sticker|document) omitted$/i.test(m.text);
      html += '<div class="wa-text' + (m.file ? " wa-caption" : "") + '">' +
        (omitted ? esc(t("mediaMissing")) : waTextHtml(m.text)) + "</div>";
    }
    html += '<span class="wa-time">' + esc(m.time) + "</span></div></div>";
  });
  html += "</div>";
  viewer.innerHTML = html;
  applyFont();
  // الوسائط تتفك وتظهر لما تقرب منها وانت بتقلب، عشان المحادثة الكبيرة ما تتقلش
  if(waObserver) waObserver.disconnect();
  var boxes = Array.prototype.slice.call(viewer.querySelectorAll(".wa-media"));
  function loadBox(box){
    var entryName = box.getAttribute("data-entry"), base = box.getAttribute("data-file");
    var entry = entryName && buf ? zipMapCache[entryName] : null;
    if(!entry){
      box.innerHTML = '<div class="missing">📎 ' + esc(base) + "<br>"+esc(t("mediaNotInZip"))+"</div>";
      return;
    }
    extractEntry(buf, entry).then(function(ab){
      var url = newBlobUrl(new Blob([ab], { type: mimeOf(base) }));
      var ext = extOf(base);
      if(IMG_EXTS.indexOf(ext) >= 0)
        box.innerHTML = '<img loading="lazy" class="' + (/^STK-|sticker/i.test(base) ? "sticker" : "") +
          '" alt="' + esc(base) + '" src="' + url + '">';
      else if(VID_EXTS.indexOf(ext) >= 0)
        box.innerHTML = '<video controls playsinline preload="metadata" src="' + url + '"></video>';
      else if(AUD_EXTS.indexOf(ext) >= 0 || ext === "opus")
        box.innerHTML = '<audio controls preload="metadata" src="' + url + '"></audio>';
      else
        box.innerHTML = '<a class="doc-link" href="' + url + '" download="' + esc(base) + '">📎 ' + esc(base) + "</a>";
    }).catch(function(){
      box.innerHTML = '<div class="missing">📎 ' + esc(base) + "<br>"+esc(t("mediaExtractFail"))+"</div>";
    });
  }
  if(typeof IntersectionObserver !== "undefined"){
    waObserver = new IntersectionObserver(function(list){
      list.forEach(function(item){
        if(item.isIntersecting){ waObserver.unobserve(item.target); loadBox(item.target); }
      });
    }, { root: viewer, rootMargin: "700px 0px" });
    boxes.forEach(function(b){ waObserver.observe(b); });
  } else {
    boxes.forEach(loadBox);
  }
  restoreScrollSoon();
}
var zipMapCache = {};
function waTitle(zipName, chatName){
  var m = /WhatsApp Chat (?:with|-)\s*(.+)\.txt$/i.exec(chatName || "");
  if(m) return m[1].trim();
  return (zipName || t("chat")).replace(/\.zip$/i, "").replace(/^WhatsApp Chat (?:with|-)\s*/i, "") || t("chat");
}
function openWhatsAppZip(buf, name, entries){
  var chat = entries.filter(function(e){
    return /(^|\/)_chat\.txt$/i.test(e.name) || /whatsapp.*\.txt$/i.test(e.name.split("/").pop());
  })[0] || entries.filter(function(e){ return /\.txt$/i.test(e.name); })[0];
  if(!chat) return Promise.resolve(false);
  return extractEntry(buf, chat).then(function(ab){
    var msgs = parseWhatsApp(decodeText(new Uint8Array(ab)));
    if(msgs.length < 2) return false;
    zipMapCache = zipMap(buf);
    var byBase = {};
    entries.forEach(function(e){ byBase[e.name.split("/").pop().toLowerCase()] = e; });
    // ملف مرفق مكتوب باسمه بس من غير علامة إرفاق
    msgs.forEach(function(m){
      if(!m.file && m.text && byBase[m.text.trim().toLowerCase()]){
        m.file = m.text.trim(); m.text = "";
      }
    });
    renderWhatsApp(msgs, waTitle(name, chat.name.split("/").pop()), buf, byBase);
    return true;
  }).catch(function(){ return false; });
}
function openHtmlZip(buf, name, entries){
  var index = entries.filter(function(e){ return /(^|\/)index\.html?$/i.test(e.name); })
    .sort(function(a, b){ return a.name.split("/").length - b.name.split("/").length; })[0];
  if(!index) return Promise.resolve(false);
  setStatus(t("unpackChat"));
  return Promise.all(entries.map(function(e){
    return extractEntry(buf, e).then(function(ab){
      return { entry:e, file:new File([ab], e.name.split("/").pop(), { type:mimeOf(e.name) }) };
    }).catch(function(){ return null; });
  })).then(function(items){
    items = items.filter(Boolean);
    var fileMap = {}, indexItem = null;
    items.forEach(function(it){
      var p = normPath(it.entry.name);
      fileMap[p] = it.file; fileMap[p.toLowerCase()] = it.file;
      var base = p.split("/").pop();
      if(!fileMap[base]) fileMap[base] = it.file;
      if(!fileMap[base.toLowerCase()]) fileMap[base.toLowerCase()] = it.file;
      if(it.entry === index) indexItem = it;
    });
    return indexItem.file.arrayBuffer().then(function(ab){
      openHtmlText(decodeText(new Uint8Array(ab)), waTitle(name, ""), fileMap,
        dirOf(normPath(index.name)));
      return true;
    });
  }).catch(function(){ return false; });
}

function openZip(buf, name){
  var entries = readZipEntries(buf).filter(function(e){ return !/\/$/.test(e.name); });
  setStatus(t("unpackZip"));
  return openWhatsAppZip(buf, name, entries).then(function(doneWa){
    if(doneWa){ setStatus(""); return; }
    return openHtmlZip(buf, name, entries).then(function(doneHtml){
      setStatus("");
      if(!doneHtml) openZipList(buf, name, entries);
    });
  });
}
function openZipList(buf, name, entries){
  showViewer(name, "doc");
  viewer.innerHTML = '<div class="file-list"><p style="margin:0;font-weight:700">' + esc(t("zipContains",{n:entries.length})) + '</p>' +
    entries.map(function(e, i){
      return '<button type="button" data-i="' + i + '"><span class="fname">' + esc(e.name) +
        '</span><span class="fsize">' + fmtSize(e.size) + "</span></button>";
    }).join("") + "</div>";
  Array.prototype.forEach.call(viewer.querySelectorAll("button[data-i]"), function(btn){
    btn.addEventListener("click", function(){
      var e = entries[Number(btn.getAttribute("data-i"))];
      setStatus(t("unpacking",{name:e.name}));
      extractEntry(buf, e).then(function(ab){
        setStatus("");
        savedScroll = 0;
        var f = new File([ab], e.name.split("/").pop(), { type: mimeOf(e.name) });
        openFile(f, false);
      }).catch(function(){ setStatus(t("unpackFail")); });
    });
  });
  applyFont();
}

/* ================= نصوص ================= */
function parseCsv(text, delim){
  var rows = [], row = [], cell = "", inQ = false;
  for(var i = 0; i < text.length; i++){
    var c = text[i];
    if(inQ){
      if(c === '"'){ if(text[i + 1] === '"'){ cell += '"'; i++; } else inQ = false; }
      else cell += c;
    } else if(c === '"'){ inQ = true; }
    else if(c === delim){ row.push(cell); cell = ""; }
    else if(c === "\n"){ row.push(cell); rows.push(row); row = []; cell = ""; }
    else if(c !== "\r"){ cell += c; }
  }
  if(cell !== "" || row.length){ row.push(cell); rows.push(row); }
  return rows;
}
function mdHtml(text){
  var lines = text.split(/\r?\n/), out = [], listType = null, inCode = false;
  function inline(s){
    return esc(s)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2">')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_]+)__/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
      .replace(/~~([^~]+)~~/g, "<s>$1</s>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function closeList(){ if(listType){ out.push(listType === "ol" ? "</ol>" : "</ul>"); listType = null; } }
  for(var i = 0; i < lines.length; i++){
    var line = lines[i];
    if(/^```/.test(line)){ closeList(); out.push(inCode ? "</pre>" : "<pre>"); inCode = !inCode; continue; }
    if(inCode){ out.push(esc(line)); continue; }
    // جدول ماركداون: سطر عناوين يليه سطر فواصل |---|
    if(/\|/.test(line) && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) &&
       lines[i + 1].indexOf("-") >= 0){
      closeList();
      function cells(row){
        return row.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|")
          .map(function(c){ return c.trim(); });
      }
      var head = cells(line), rows = [];
      i += 2;
      while(i < lines.length && /\|/.test(lines[i]) && lines[i].trim()){ rows.push(cells(lines[i])); i++; }
      i--;
      out.push('<table dir="auto"><tr>' + head.map(function(c){ return "<th>" + inline(c) + "</th>"; }).join("") + "</tr>" +
        rows.map(function(r){
          return "<tr>" + head.map(function(_, ci){ return "<td>" + inline(r[ci] || "") + "</td>"; }).join("") + "</tr>";
        }).join("") + "</table>");
      continue;
    }
    var h = /^(#{1,6})\s+(.*)$/.exec(line);
    var ul = /^\s*[-*+]\s+(.*)$/.exec(line);
    var ol = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    var quote = /^\s*>\s?(.*)$/.exec(line);
    if(h){ closeList(); out.push("<h" + h[1].length + ">" + inline(h[2]) + "</h" + h[1].length + ">"); }
    else if(/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)){ closeList(); out.push("<hr>"); }
    else if(ul){ if(listType !== "ul"){ closeList(); out.push("<ul>"); listType = "ul"; }
      out.push("<li>" + inline(ul[1]) + "</li>"); }
    else if(ol){ if(listType !== "ol"){ closeList(); out.push("<ol>"); listType = "ol"; }
      out.push("<li>" + inline(ol[1]) + "</li>"); }
    else if(quote){ closeList(); out.push("<blockquote>" + inline(quote[1]) + "</blockquote>"); }
    else if(!line.trim()) closeList();
    else { closeList(); out.push("<p>" + inline(line) + "</p>"); }
  }
  closeList();
  if(inCode) out.push("</pre>");
  return out.join("\n");
}

/* ================= عارض PDF داخل التطبيق (PDF.js محلي) =================
   كروم أندرويد لا يعرض PDF من blob داخل iframe (يظهر أيقونة وزر Open)،
   لذا تُرسم كل صفحة كما هي في الملف على canvas داخل ABM نفسه. */
var pdfState = null;   // {token, doc, observer, textReady, textFailed}
var pdfTokenSeq = 0;
var pdfJsPromise = null;
function ensurePdfJs(){
  if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if(pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise(function(resolve, reject){
    var sc = document.createElement("script");
    sc.src = "vendor/pdf.min.js";
    sc.onload = function(){
      if(window.pdfjsLib){
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js";
        resolve(window.pdfjsLib);
      } else reject(new Error("pdfjs-missing"));
    };
    sc.onerror = function(){ pdfJsPromise = null; reject(new Error("pdfjs-load")); };
    document.head.appendChild(sc);
  });
  return pdfJsPromise;
}
function destroyPdf(){
  if(!pdfState) return;
  var st = pdfState; pdfState = null;
  if(st.observer) st.observer.disconnect();
  if(st.unloadObserver) st.unloadObserver.disconnect();
  if(st.doc) st.doc.destroy().catch(function(){});
}
function pdfFail(file){
  var url = newBlobUrl(file);
  viewer.innerHTML = '<div class="notice"><div class="big">⚠️</div>' +
    "<p><b>" + esc(t("pdfError")) + "</b></p>" +
    '<a class="btn" href="' + url + '" download="' + esc(file.name) + '">⬇ ' + esc(t("downloadHint")) + "</a></div>";
  setStatus("");
}
function buildPdfTextLayer(page, viewport, layer, cssWidth){
  return page.getTextContent().then(function(tc){
    var frag = document.createDocumentFragment();
    tc.items.forEach(function(item){
      if(!item.str) return;
      var tx = window.pdfjsLib.Util.transform(viewport.transform, item.transform);
      var fontHeight = Math.hypot(tx[2], tx[3]);
      if(!fontHeight) return;
      var span = document.createElement("span");
      span.textContent = item.str + (item.hasEOL ? " " : "");
      span.style.left = (tx[4] / cssWidth * 100) + "%";
      span.style.top = ((tx[5] - fontHeight) / cssWidth * 100) + "%";
      span.style.fontSize = (fontHeight / cssWidth * 100) + "cqw";
      var angle = Math.atan2(tx[1], tx[0]);
      if(angle) span.style.transform = "rotate(" + angle + "rad)";
      frag.appendChild(span);
    });
    layer.appendChild(frag);
  });
}
function ensurePdfText(holder, page, viewport, cssWidth){
  if(holder._textPromise) return holder._textPromise;
  var layer = holder.querySelector(".pdf-text");
  if(!layer){
    layer = document.createElement("div");
    layer.className = "pdf-text";
    holder.appendChild(layer);
  }
  holder._textPromise = buildPdfTextLayer(page, viewport, layer, cssWidth)
    .catch(function(){ holder._textPromise = null; });
  return holder._textPromise;
}
function renderPdfPage(st, pageNo, holder){
  if(holder.dataset.rendered || holder.dataset.rendering) return;
  holder.dataset.rendering = "1";
  st.doc.getPage(pageNo).then(function(page){
    if(!pdfState || pdfState.token !== st.token) return;
    var vp1 = page.getViewport({ scale: 1 });
    holder.dataset.pw = vp1.width; holder.dataset.ph = vp1.height;
    var cssWidth = holder.clientWidth || (viewer.clientWidth - 20);
    var scale = cssWidth / vp1.width;
    var viewport = page.getViewport({ scale: scale });
    holder.style.aspectRatio = vp1.width + " / " + vp1.height;
    // حدّ الدقة عند 2x: كان 2.6x فيستهلك ~70% ذاكرة/رسم أكثر دون فرق مرئي
    var out = Math.min(2, window.devicePixelRatio || 1);
    if(viewport.width * out > 2400) out = 2400 / viewport.width;
    var canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width * out);
    canvas.height = Math.floor(viewport.height * out);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", t("pdfPageOf", { i: pageNo, n: st.doc.numPages }));
    var layer = holder.querySelector(".pdf-text") || document.createElement("div");
    layer.className = "pdf-text";
    // لا نمسح محتوى الصفحة كله: طبقتا النص والتعديل/التوقيع يجب أن تبقيا
    // عند إعادة رسم صفحة فُرّغت صورتها لتوفير الذاكرة.
    var wait = holder.querySelector(".pdf-wait");
    if(wait) wait.remove();
    var oldCanvas = holder.querySelector("canvas");
    if(oldCanvas) oldCanvas.remove();
    holder.insertBefore(canvas, holder.firstChild);
    if(!layer.parentNode) holder.appendChild(layer);
    holder.dataset.rendered = "1";
    delete holder.dataset.rendering;
    var ctx = canvas.getContext("2d");
    page.render({ canvasContext: ctx, viewport: viewport,
      transform: out !== 1 ? [out, 0, 0, out, 0, 0] : null }).promise
      .catch(function(){});
    ensurePdfText(holder, page, viewport, cssWidth);
  }).catch(function(){ delete holder.dataset.rendering; });
}
function openPdf(file){
  showViewer(file.name, "pdf");
  var token = ++pdfTokenSeq;
  var st = { token: token, doc: null, observer: null, textReady: false, textFailed: false };
  pdfState = st;
  viewer.innerHTML = '<div class="pdf-loading"><div class="pdf-spin"></div>' + esc(t("pdfLoading")) + "</div>";
  setStatus(t("pdfLoading"));
  Promise.all([ensurePdfJs(), file.arrayBuffer()]).then(function(res){
    if(!pdfState || pdfState.token !== token) return null;
    st.bytes = res[1].slice(0);
    var task = res[0].getDocument({ data: new Uint8Array(res[1]), isEvalSupported: false });
    task.onPassword = function(updatePassword, reason){
      var pw = window.prompt(t(reason === 2 ? "pdfPasswordWrong" : "pdfPassword"));
      if(pw) updatePassword(pw);
      else task.destroy().catch(function(){});
    };
    return task.promise;
  }).then(function(doc){
    if(!doc || !pdfState || pdfState.token !== token){ if(doc) doc.destroy().catch(function(){}); return; }
    st.doc = doc;
    var n = doc.numPages;
    var wrap = document.createElement("div");
    wrap.className = "pdf-wrap";
    var holders = [];
    for(var i = 1; i <= n; i++){
      var holder = document.createElement("div");
      holder.className = "pdf-page";
      holder.style.aspectRatio = "595 / 842";
      holder.dataset.page = i;
      holder.innerHTML = '<div class="pdf-wait">' + esc(t("pdfPageOf", { i: i, n: n })) + "</div>";
      var label = document.createElement("div");
      label.className = "pdf-pageno";
      label.textContent = t("pdfPageOf", { i: i, n: n });
      wrap.appendChild(holder);
      wrap.appendChild(label);
      holders.push(holder);
    }
    viewer.innerHTML = "";
    viewer.appendChild(wrap);
    applyFont();
    setStatus(t("pdfPages", { n: n }));
    // مقاسات الصفحات الحقيقية أولًا (للمستندات الصغيرة/المتوسطة) حتى لا يقفز التمرير
    var sizes = Promise.resolve();
    if(n <= 80){
      sizes = holders.reduce(function(chain, holder, idx){
        return chain.then(function(){
          if(!pdfState || pdfState.token !== token) return;
          return doc.getPage(idx + 1).then(function(page){
            var vp = page.getViewport({ scale: 1 });
            holder.dataset.pw = vp.width; holder.dataset.ph = vp.height;
            holder.style.aspectRatio = vp.width + " / " + vp.height;
          }).catch(function(){});
        });
      }, Promise.resolve());
    }
    sizes.then(function(){
      if(!pdfState || pdfState.token !== token) return;
      restoreScrollSoon();
      if("IntersectionObserver" in window){
        st.observer = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            if(en.isIntersecting) renderPdfPage(st, Number(en.target.dataset.page), en.target);
          });
        }, { root: viewer, rootMargin: "600px 0px" });
        holders.forEach(function(h){ st.observer.observe(h); });
        // تفريغ صورة الصفحات البعيدة جدًا: كل صفحة مرسومة تحتفظ بbitmap
        // بعدة ميجابايت، فالملف الطويل كان يراكمها كلها في الذاكرة.
        // طبقتا النص والتعديل تبقيان، والصورة تُعاد عند الرجوع للصفحة.
        st.unloadObserver = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            var holder = en.target;
            if(en.isIntersecting || !holder.dataset.rendered) return;
            var canvas = holder.querySelector("canvas");
            if(canvas){ canvas.width = 0; canvas.height = 0; canvas.remove(); }
            delete holder.dataset.rendered;
            var wait = document.createElement("div");
            wait.className = "pdf-wait";
            wait.textContent = t("pdfPageOf", { i: Number(holder.dataset.page), n: n });
            holder.insertBefore(wait, holder.firstChild);
          });
        }, { root: viewer, rootMargin: "1800px 0px" });
        holders.forEach(function(h){ st.unloadObserver.observe(h); });
      } else {
        holders.forEach(function(h, idx){ renderPdfPage(st, idx + 1, h); });
      }
      // طبقة النص لكل الصفحات في الخلفية حتى يعمل البحث في المستند كله
      // تُبنى في وقت خمول المتصفح حتى لا تنافس رسم الصفحات أثناء التمرير
      var idle = function(){
        return new Promise(function(res){
          if(window.requestIdleCallback) requestIdleCallback(res, { timeout: 1500 });
          else setTimeout(res, 50);
        });
      };
      var chain = Promise.resolve();
      holders.forEach(function(holder, idx){
        if(idx && idx % 4 === 0) chain = chain.then(idle);
        chain = chain.then(function(){
          if(!pdfState || pdfState.token !== token) return;
          if(holder._textPromise) return holder._textPromise;
          return doc.getPage(idx + 1).then(function(page){
            var cssWidth = holder.clientWidth || (viewer.clientWidth - 20);
            var vp1 = page.getViewport({ scale: 1 });
            var viewport = page.getViewport({ scale: cssWidth / vp1.width });
            return ensurePdfText(holder, page, viewport, cssWidth);
          }).catch(function(){});
        });
      });
      chain.then(function(){ if(pdfState && pdfState.token === token) st.textReady = true; });
    });
  }).catch(function(){
    if(pdfState && pdfState.token === token){ destroyPdf(); pdfFail(file); }
  });
}


/* ================= ملء الشاشة ================= */
var fsFallback = false, fsPushed = false, fsRatio = null;
var FS_EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
var FS_COMPRESS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
function isFs(){ return document.fullscreenElement === viewerWrap || fsFallback; }
function updateFsBtn(){
  var b = $("fsBtn"); if(!b) return;
  var on = isFs();
  b.innerHTML = on ? FS_COMPRESS : FS_EXPAND;
  b.setAttribute("aria-label", t(on ? "exitFullscreen" : "fullscreen"));
  b.title = t(on ? "exitFullscreen" : "fullscreen");
  var eb = $("editBtn"); if(eb) eb.title = t("edit");
}
function captureRatio(){
  var max = viewer.scrollHeight - viewer.clientHeight;
  fsRatio = max > 0 ? viewer.scrollTop / max : 0;
}
function afterFsChange(){
  updateFsBtn();
  setTimeout(function(){
    if(fsRatio != null){
      var max = viewer.scrollHeight - viewer.clientHeight;
      if(max > 0) viewer.scrollTop = fsRatio * max;
    }
    refreshPdfPages();
  }, 80);
}
function refreshPdfPages(){
  if(!pdfState || !pdfState.doc) return;
  var st = pdfState;
  Array.prototype.forEach.call(viewer.querySelectorAll(".pdf-page"), function(holder){
    if(holder.dataset.rendered){
      delete holder.dataset.rendered;
      if(st.observer){ st.observer.unobserve(holder); st.observer.observe(holder); }
      else renderPdfPage(st, Number(holder.dataset.page), holder);
    }
  });
}
function enterFs(){
  captureRatio();
  function fallback(){
    fsFallback = true;
    viewerWrap.classList.add("fs-fallback");
    afterFsChange();
  }
  try{
    if(viewerWrap.requestFullscreen){
      var p = viewerWrap.requestFullscreen({ navigationUI: "hide" });
      if(p && p.catch) p.catch(fallback);
    } else fallback();
  }catch(e){ fallback(); }
  if(!fsPushed){
    try{ history.pushState({ abmFs: true }, ""); fsPushed = true; }catch(e){}
  }
}
function exitFs(fromBack){
  captureRatio();
  if(fsFallback){
    fsFallback = false;
    viewerWrap.classList.remove("fs-fallback");
    afterFsChange();
  } else if(document.fullscreenElement){
    var p = document.exitFullscreen();
    if(p && p.catch) p.catch(function(){});
    /* fullscreenchange هيعمل afterFsChange */
  }
  if(fsPushed && !fromBack){
    fsPushed = false;
    try{ history.back(); }catch(e){}
  } else if(fromBack){ fsPushed = false; }
  updateFsBtn();
}
document.addEventListener("fullscreenchange", function(){
  if(!document.fullscreenElement && fsPushed){
    /* الخروج بزر الرجوع في المتصفح: شيل حالة التاريخ بتاعتنا */
    fsPushed = false;
    try{ history.back(); }catch(e){}
  }
  afterFsChange();
});
window.addEventListener("popstate", function(){
  if(isFs()) exitFs(true);
  else fsPushed = false;
});
document.addEventListener("keydown", function(e){
  if(e.key === "Escape" && fsFallback) exitFs();
});
$("fsBtn").addEventListener("click", function(){ isFs() ? exitFs() : enterFs(); });
updateFsBtn();

/* ================= تعديل PDF =================
   اضغط كلمة لتغييرها/حذفها، أو أضف نصًا في أي مكان، أو امسح.
   التعديل يُختم على نسخة جديدة (النص المُدخل يُرسم كصورة حتى يظهر
   العربي مشكّلًا صحيحًا)، والملف الأصلي لا يتغير أبدًا. */
var pdfEdits = [], editOn = false, editTool = "replace", editPending = null;
var pdfLibPromise = null;
function ensurePdfLib(){
  if(window.PDFLib) return Promise.resolve(window.PDFLib);
  if(pdfLibPromise) return pdfLibPromise;
  pdfLibPromise = new Promise(function(resolve, reject){
    var sc = document.createElement("script");
    sc.src = "vendor/pdf-lib.min.js";
    sc.onload = function(){ window.PDFLib ? resolve(window.PDFLib) : reject(new Error("pdflib")); };
    sc.onerror = function(){ pdfLibPromise = null; reject(new Error("pdflib-load")); };
    document.head.appendChild(sc);
  });
  return pdfLibPromise;
}
function onShowViewerKind(kind){
  $("editBtn").classList.toggle("hidden", kind !== "pdf");
  if(kind !== "pdf") setEditMode(false);
  pdfEdits = [];
  updateEditHint();
}
function updateEditHint(){
  var h = $("editHint"); if(!h || !pdfEdits) return;
  var noText = editOn && !viewer.querySelector(".pdf-text span");
  h.textContent = (editTool === "sign" ? t("signHintTap") :
    (noText ? t("editNoText") + " " : "") + t("editHint")) +
    (pdfEdits.length ? " • " + t("editCount", { n: pdfEdits.length }) : "");
  $("editUndoBtn").disabled = !pdfEdits.length;
  $("editSaveBtn").disabled = !pdfEdits.length;
}
function setEditMode(on){
  editOn = !!on;
  $("editBar").classList.toggle("hidden", !editOn);
  document.body.classList.toggle("pdf-editing", editOn);
  if(editOn) setEditTool("replace");
  updateEditHint();
}
function setEditTool(tool){
  editTool = tool;
  $("editModeReplace").classList.toggle("active", tool === "replace");
  $("editModeAdd").classList.toggle("active", tool === "add");
  $("editModeErase").classList.toggle("active", tool === "erase");
  $("editModeSign").classList.toggle("active", tool === "sign");
  updateEditHint();
}
$("editBtn").addEventListener("click", function(){ setEditMode(!editOn); });
$("editCloseBtn").addEventListener("click", function(){ setEditMode(false); });
$("editModeReplace").addEventListener("click", function(){ setEditTool("replace"); });
$("editModeAdd").addEventListener("click", function(){ setEditTool("add"); });
$("editModeErase").addEventListener("click", function(){ setEditTool("erase"); });
$("editModeSign").addEventListener("click", function(){ setEditTool("sign"); });
$("editUndoBtn").addEventListener("click", function(){
  var last = pdfEdits.pop();
  if(last && last.group)
    while(pdfEdits.length && pdfEdits[pdfEdits.length - 1].group === last.group) pdfEdits.pop();
  renderEditOverlays(); updateEditHint();
});
function sampleBg(holder, rx, ry){
  try{
    var canvas = holder.querySelector("canvas");
    if(!canvas) return [1, 1, 1];
    var ctx = canvas.getContext("2d");
    var x = Math.max(0, Math.min(canvas.width - 1, Math.floor(rx * canvas.width)));
    var y = Math.max(0, Math.min(canvas.height - 1, Math.floor(ry * canvas.height)));
    var d = ctx.getImageData(x, y, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  }catch(e){ return [1, 1, 1]; }
}
function renderEditOverlays(){
  Array.prototype.forEach.call(viewer.querySelectorAll(".pdf-page"), function(holder){
    var old = holder.querySelector(".pdf-edit-layer");
    if(old) old.remove();
    var pageNo = Number(holder.dataset.page);
    var mine = pdfEdits.filter(function(e){ return e.page === pageNo; });
    if(!mine.length) return;
    var pw = Number(holder.dataset.pw) || 595, ph = Number(holder.dataset.ph) || 842;
    var layer = document.createElement("div");
    layer.className = "pdf-edit-layer";
    mine.forEach(function(e){
      if(e.type === "sign"){
        var sbox = document.createElement("div");
        sbox.className = "pdf-sign-box";
        sbox.style.left = (e.x / pw * 100) + "%";
        sbox.style.top = ((ph - e.y - e.h) / ph * 100) + "%";
        sbox.style.width = (e.w / pw * 100) + "%";
        sbox.style.height = (e.h / ph * 100) + "%";
        var simg = document.createElement("img"); simg.src = e.dataUrl; simg.alt = "";
        var handle = document.createElement("div");
        handle.className = "pdf-sign-handle"; handle.textContent = "⤡";
        sbox.appendChild(simg); sbox.appendChild(handle);
        attachSignDrag(sbox, handle, e, holder, pw, ph);
        layer.appendChild(sbox);
        return;
      }
      var box = document.createElement("div");
      box.className = "pdf-edit-box";
      box.style.left = (e.x / pw * 100) + "%";
      box.style.top = ((ph - e.y - e.h) / ph * 100) + "%";
      box.style.width = (e.w / pw * 100) + "%";
      box.style.height = (e.h / ph * 100) + "%";
      box.style.background = "rgb(" + e.bg.map(function(c){ return Math.round(c * 255); }).join(",") + ")";
      if(e.text){
        var sp = document.createElement("span");
        sp.textContent = e.text;
        sp.dir = "auto";
        sp.style.fontSize = (e.fontSize / pw * 100) + "cqw";
        if(e.rtl) box.style.justifyContent = "flex-end";
        box.appendChild(sp);
      }
      layer.appendChild(box);
    });
    holder.appendChild(layer);
  });
}
function spanRect(holder, sp){
  /* top% في طبقة النص محسوبة من العرض، فالـrect الفعلي مزاح؛ صحّحه من قيم CSS */
  var hr = holder.getBoundingClientRect();
  var r = sp.getBoundingClientRect();
  var top = hr.top + (parseFloat(sp.style.top) || 0) / 100 * hr.width;
  var h = (parseFloat(sp.style.fontSize) || 0) / 100 * hr.width;
  return { left: r.left, right: r.right, width: r.width,
    top: top, bottom: top + h, height: h };
}
function wordAt(holder, clientX, clientY){
  var spans = holder.querySelectorAll(".pdf-text span");
  var best = null, bestDist = 1e9;
  Array.prototype.forEach.call(spans, function(sp){
    var r = spanRect(holder, sp);
    if(!r.width) return;
    var dx = clientX < r.left ? r.left - clientX : (clientX > r.right ? clientX - r.right : 0);
    var dy = clientY < r.top ? r.top - clientY : (clientY > r.bottom ? clientY - r.bottom : 0);
    var dist = dx + dy * 3;
    if(dist < bestDist){ bestDist = dist; best = { span: sp, rect: r }; }
  });
  if(!best || bestDist > 60) return null;
  /* العربي في PDF غالبًا حروف منفصلة (presentation forms): اجمع حروف السطر في كلمات */
  if(best.span.textContent.trim().length <= 2 || /[\uFB50-\uFEFF]/.test(best.span.textContent)){
    var line = [];
    Array.prototype.forEach.call(spans, function(sp){
      var r = spanRect(holder, sp);
      if(r.width && Math.abs(r.top - best.rect.top) < best.rect.height * 0.6)
        line.push({ sp: sp, rect: r });
    });
    line.sort(function(a, b){ return a.rect.left - b.rect.left; });
    var clusters = [], cur = null;
    line.forEach(function(it){
      if(!it.sp.textContent.trim()){ cur = null; return; }
      if(!cur || it.rect.left - cur.right > best.rect.height * 0.16){
        cur = { items: [], left: it.rect.left, right: it.rect.right,
          top: it.rect.top, height: it.rect.height };
        clusters.push(cur);
      }
      cur.items.push(it);
      cur.right = Math.max(cur.right, it.rect.right);
    });
    var chosen = null, cd = 1e9;
    clusters.forEach(function(c){
      var d = clientX < c.left ? c.left - clientX : (clientX > c.right ? clientX - c.right : 0);
      if(d < cd){ cd = d; chosen = c; }
    });
    if(chosen && cd < 60){
      var raw = chosen.items.map(function(it){ return it.sp.textContent; }).join("");
      var isRtl = /[\u0590-\u08FF\uFB50-\uFEFF]/.test(raw);
      var word = (isRtl ? raw.split("").reverse().join("") : raw)
        .normalize("NFKC").replace(/\s+/g, "");
      var hr2 = holder.getBoundingClientRect();
      var pw2 = Number(holder.dataset.pw) || 595, ph2 = Number(holder.dataset.ph) || 842;
      return { word: word, rtl: isRtl,
        x: (chosen.left - hr2.left) / hr2.width * pw2,
        w: (chosen.right - chosen.left) / hr2.width * pw2,
        yTop: (chosen.top - hr2.top) / hr2.height * ph2,
        h: chosen.height / hr2.height * ph2,
        fontSize: chosen.height / hr2.height * ph2 * 0.92 };
    }
  }
  var text = best.span.textContent.replace(/\s+$/, "");
  var words = text.split(/\s+/).filter(Boolean);
  if(!words.length) return null;
  var rtl = /[\u0590-\u08FF]/.test(text);
  var r = best.rect;
  var rel = Math.max(0, Math.min(0.999, (clientX - r.left) / r.width));
  if(rtl) rel = 1 - rel;
  /* تقدير حدود الكلمة بتناسب عروض الحروف */
  var cv = document.createElement("canvas").getContext("2d");
  cv.font = "100px sans-serif";
  var widths = words.map(function(w){ return cv.measureText(w).width; });
  var spaceW = cv.measureText(" ").width;
  var total = widths.reduce(function(a, b){ return a + b; }, 0) + spaceW * (words.length - 1);
  var pos = rel * total, acc = 0, idx = words.length - 1, startFrac = 0, wFrac = 1;
  for(var i = 0; i < words.length; i++){
    if(pos <= acc + widths[i] + spaceW / 2){
      idx = i; startFrac = acc / total; wFrac = widths[i] / total; break;
    }
    acc += widths[i] + spaceW;
  }
  var hr = holder.getBoundingClientRect();
  var pw = Number(holder.dataset.pw) || 595, ph = Number(holder.dataset.ph) || 842;
  var xFrac = rtl ? (1 - startFrac - wFrac) : startFrac;
  var leftPx = r.left + xFrac * r.width;
  return {
    word: words[idx], rtl: rtl,
    x: (leftPx - hr.left) / hr.width * pw,
    w: wFrac * r.width / hr.width * pw,
    yTop: (r.top - hr.top) / hr.height * ph,
    h: r.height / hr.height * ph,
    fontSize: r.height / hr.height * ph * 0.92
  };
}
function openEditModal(pending, titleKey, initial, showDelete){
  editPending = pending;
  $("editModalTitle").textContent = t(titleKey);
  $("editInput").value = initial || "";
  $("editInput").dir = "auto";
  $("editDeleteBtn").classList.toggle("hidden", !showDelete);
  $("editModal").classList.remove("hidden");
  setTimeout(function(){ $("editInput").focus(); $("editInput").select(); }, 60);
}
function closeEditModal(){
  editPending = null;
  $("editModal").classList.add("hidden");
}
function commitEdit(text){
  if(!editPending) return;
  var e = editPending;
  e.text = text || "";
  e.type = e.text ? (e.word ? "replace" : "add") : "erase";
  pdfEdits.push(e);
  closeEditModal();
  renderEditOverlays();
  updateEditHint();
}
$("editApplyBtn").addEventListener("click", function(){
  commitEdit($("editInput").value.trim());
});
$("editDeleteBtn").addEventListener("click", function(){ commitEdit(""); });
$("editCancelBtn").addEventListener("click", closeEditModal);
$("editInput").addEventListener("keydown", function(e){
  if(e.key === "Enter") commitEdit($("editInput").value.trim());
});
viewer.addEventListener("click", function(ev){
  if(!editOn || !current || current.kind !== "pdf") return;
  if(ev.target.closest && ev.target.closest(".pdf-sign-box")) return;
  var holder = ev.target.closest ? ev.target.closest(".pdf-page") : null;
  if(!holder) return;
  var hr = holder.getBoundingClientRect();
  var pw = Number(holder.dataset.pw) || 595, ph = Number(holder.dataset.ph) || 842;
  var rx = (ev.clientX - hr.left) / hr.width, ry = (ev.clientY - hr.top) / hr.height;
  var bg = sampleBg(holder, Math.max(0, rx - 0.02), Math.max(0, ry - 0.02));
  var pageNo = Number(holder.dataset.page);
  if(editTool === "sign"){
    openSignPad({ page: pageNo, rx: rx, ry: ry, pw: pw, ph: ph });
    return;
  }
  if(editTool === "add"){
    var fs = 18;
    openEditModal({ page: pageNo, x: rx * pw, y: ph - ry * ph - fs, w: pw * 0.6,
      h: fs * 1.35, fontSize: fs, bg: bg, rtl: false }, "editAddTitle", "", false);
    return;
  }
  var hit = wordAt(holder, ev.clientX, ev.clientY);
  if(hit){
    var pad = hit.fontSize * 0.30;
    var pending = { page: pageNo, x: hit.x - pad, y: ph - hit.yTop - hit.h - pad * 0.4,
      w: hit.w + pad * 2, h: hit.h + pad * 0.8, fontSize: hit.fontSize,
      bg: bg, rtl: hit.rtl, word: hit.word };
    if(editTool === "erase"){ editPending = pending; commitEdit(""); }
    else openEditModal(pending, "editWordTitle", hit.word, true);
  } else if(editTool === "erase"){
    var ew = pw * 0.28, eh = 26;
    editPending = { page: pageNo, x: rx * pw - ew / 2, y: ph - ry * ph - eh / 2,
      w: ew, h: eh, fontSize: 16, bg: bg, rtl: false };
    commitEdit("");
  }
});
function textStampPng(text, fontSize){
  var scale = 4;
  var cv = document.createElement("canvas");
  var ctx = cv.getContext("2d");
  ctx.font = (fontSize * scale) + "px system-ui, 'Segoe UI', Tahoma, Arial, sans-serif";
  var w = Math.ceil(ctx.measureText(text).width) + 8;
  var h = Math.ceil(fontSize * 1.45 * scale);
  cv.width = w; cv.height = h;
  ctx = cv.getContext("2d");
  ctx.font = (fontSize * scale) + "px system-ui, 'Segoe UI', Tahoma, Arial, sans-serif";
  ctx.fillStyle = "#111111";
  ctx.textBaseline = "middle";
  ctx.direction = /[\u0590-\u08FF]/.test(text) ? "rtl" : "ltr";
  ctx.fillText(text, ctx.direction === "rtl" ? w - 4 : 4, h / 2);
  return { dataUrl: cv.toDataURL("image/png"), widthPt: w / scale, heightPt: h / scale };
}
$("editSaveBtn").addEventListener("click", function(){
  if(!pdfEdits.length || !pdfState || !pdfState.bytes) return;
  var btn = $("editSaveBtn");
  btn.disabled = true;
  ensurePdfLib().then(function(PDFLib){
    return PDFLib.PDFDocument.load(pdfState.bytes.slice(0)).then(function(doc){
      var pages = doc.getPages();
      var jobs = pdfEdits.map(function(e){
        var page = pages[e.page - 1];
        if(!page) return Promise.resolve();
        if(e.type === "sign"){
          return doc.embedPng(e.dataUrl).then(function(img){
            page.drawImage(img, { x: e.x, y: e.y, width: e.w, height: e.h });
          });
        }
        page.drawRectangle({ x: e.x, y: e.y, width: e.w, height: e.h,
          color: PDFLib.rgb(e.bg[0], e.bg[1], e.bg[2]) });
        if(!e.text) return Promise.resolve();
        var stamp = textStampPng(e.text, e.fontSize);
        return doc.embedPng(stamp.dataUrl).then(function(img){
          var x = e.rtl ? (e.x + e.w - stamp.widthPt) : e.x;
          page.drawImage(img, { x: x, y: e.y + (e.h - stamp.heightPt) / 2,
            width: stamp.widthPt, height: stamp.heightPt });
        });
      });
      return Promise.all(jobs).then(function(){ return doc.save(); });
    });
  }).then(function(bytes){
    var blob = new Blob([bytes], { type: "application/pdf" });
    var name = (currentFile ? currentFile.name.replace(/\.pdf$/i, "") : "ABM") + "-edited.pdf";
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
    setStatus(t("editSaved"));
  }).catch(function(){
    setStatus(t("editSaveFail"));
  }).then(function(){ updateEditHint(); });
});



/* ================= توقيع PDF ================= */
var signPending = null, signDrawn = false, signDrawing = false, signLast = null;
function signPadCtx(){ return $("signPad").getContext("2d"); }
function clearSignPad(){
  var cv = $("signPad"), ctx = signPadCtx();
  ctx.clearRect(0, 0, cv.width, cv.height);
  signDrawn = false; $("signPlaceBtn").disabled = true;
}
function openSignPad(pending){
  signPending = pending;
  clearSignPad();
  $("signModal").classList.remove("hidden");
}
function closeSignPad(){ signPending = null; $("signModal").classList.add("hidden"); }
function signPos(ev){
  var cv = $("signPad"), r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * cv.width,
           y: (ev.clientY - r.top) / r.height * cv.height };
}
$("signPad").addEventListener("pointerdown", function(ev){
  ev.preventDefault();
  try{ $("signPad").setPointerCapture(ev.pointerId); }catch(e){}
  signDrawing = true; signLast = signPos(ev);
  var ctx = signPadCtx();
  ctx.fillStyle = "#123a52"; ctx.beginPath();
  ctx.arc(signLast.x, signLast.y, 3.2, 0, Math.PI * 2); ctx.fill();
  signDrawn = true; $("signPlaceBtn").disabled = false;
});
$("signPad").addEventListener("pointermove", function(ev){
  if(!signDrawing) return;
  ev.preventDefault();
  var pos = signPos(ev), ctx = signPadCtx();
  ctx.strokeStyle = "#123a52"; ctx.lineWidth = 6.5;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(signLast.x, signLast.y);
  ctx.lineTo(pos.x, pos.y); ctx.stroke();
  signLast = pos;
});
["pointerup","pointercancel"].forEach(function(n){
  $("signPad").addEventListener(n, function(){ signDrawing = false; });
});
$("signClearBtn").addEventListener("click", clearSignPad);
$("signCancelBtn").addEventListener("click", closeSignPad);
$("signPlaceBtn").addEventListener("click", function(){
  if(!signPending || !signDrawn) return;
  var cv = $("signPad");
  /* قصّ التوقيع على حدود الرسم الفعلية */
  var ctx = signPadCtx(), data = ctx.getImageData(0, 0, cv.width, cv.height).data;
  var minX = cv.width, minY = cv.height, maxX = 0, maxY = 0, found = false;
  for(var y = 0; y < cv.height; y += 2) for(var x = 0; x < cv.width; x += 2){
    if(data[(y * cv.width + x) * 4 + 3] > 10){
      found = true;
      if(x < minX) minX = x; if(x > maxX) maxX = x;
      if(y < minY) minY = y; if(y > maxY) maxY = y;
    }
  }
  if(!found) return;
  var pad = 14;
  minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
  maxX = Math.min(cv.width, maxX + pad); maxY = Math.min(cv.height, maxY + pad);
  var crop = document.createElement("canvas");
  crop.width = maxX - minX; crop.height = maxY - minY;
  crop.getContext("2d").drawImage(cv, minX, minY, crop.width, crop.height,
    0, 0, crop.width, crop.height);
  var pw = signPending.pw, ph = signPending.ph;
  var w = pw * (Number($("signSize").value) || 38) / 100;
  var h = w * crop.height / crop.width;
  var ex = Math.max(0, Math.min(pw - w, signPending.rx * pw - w / 2));
  var ey = Math.max(0, Math.min(ph - h, ph - signPending.ry * ph - h / 2));
  pdfEdits.push({ type: "sign", page: signPending.page, x: ex, y: ey, w: w, h: h,
    fontSize: 16, bg: [1, 1, 1], rtl: false, text: "", dataUrl: crop.toDataURL("image/png") });
  closeSignPad();
  renderEditOverlays(); updateEditHint();
});
function attachSignDrag(box, handle, e, holder, pw, ph){
  function start(ev, resize){
    if(!editOn) return;
    ev.preventDefault(); ev.stopPropagation();
    var hr = holder.getBoundingClientRect();
    var sx = ev.clientX, sy = ev.clientY;
    var ox = e.x, oy = e.y, ow = e.w, oh = e.h, ratio = oh / ow;
    function move(mv){
      var dx = (mv.clientX - sx) / hr.width * pw;
      var dy = (mv.clientY - sy) / hr.height * ph;
      if(resize){
        e.w = Math.max(pw * 0.08, Math.min(pw - e.x, ow + dx));
        e.h = e.w * ratio;
        e.y = Math.max(0, oy + oh - e.h);
      } else {
        e.x = Math.max(0, Math.min(pw - e.w, ox + dx));
        e.y = Math.max(0, Math.min(ph - e.h, oy - dy));
      }
      box.style.left = (e.x / pw * 100) + "%";
      box.style.top = ((ph - e.y - e.h) / ph * 100) + "%";
      box.style.width = (e.w / pw * 100) + "%";
      box.style.height = (e.h / ph * 100) + "%";
    }
    function up(){
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
    }
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  }
  box.addEventListener("pointerdown", function(ev){ start(ev, false); });
  handle.addEventListener("pointerdown", function(ev){ start(ev, true); });
}

/* ================= دمج ملفات PDF ================= */
var mergeFiles = [], mergeUrl = null;
function renderMergeList(){
  var list = $("mergeList"); list.innerHTML = "";
  mergeFiles.forEach(function(f, i){
    var row = document.createElement("div"); row.className = "merge-item";
    var name = document.createElement("span"); name.className = "mname";
    name.textContent = (i + 1) + ". " + f.name + " (" + fmtSize(f.size) + ")";
    row.appendChild(name);
    [["▲","moveUp",-1],["▼","moveDown",1],["✕","removeFile",0]].forEach(function(cfg){
      var b = document.createElement("button"); b.type = "button";
      b.textContent = cfg[0]; b.setAttribute("aria-label", t(cfg[1])); b.title = t(cfg[1]);
      if(cfg[2] === -1 && i === 0) b.disabled = true;
      if(cfg[2] === 1 && i === mergeFiles.length - 1) b.disabled = true;
      b.addEventListener("click", function(){
        if(cfg[2] === 0) mergeFiles.splice(i, 1);
        else {
          var j = i + cfg[2], tmp = mergeFiles[i];
          mergeFiles[i] = mergeFiles[j]; mergeFiles[j] = tmp;
        }
        renderMergeList();
      });
      row.appendChild(b);
    });
    list.appendChild(row);
  });
  $("mergeDoBtn").disabled = mergeFiles.length < 2;
  if(mergeFiles.length && mergeFiles.length < 2)
    $("mergeStatus").textContent = t("mergeNeed");
  else if($("mergeStatus").textContent === t("mergeNeed"))
    $("mergeStatus").textContent = "";
}
$("mergeBtn").addEventListener("click", function(){
  $("mergeSheet").classList.remove("hidden");
  renderMergeList();
});
$("mergeCloseBtn").addEventListener("click", function(){
  $("mergeSheet").classList.add("hidden");
});
$("mergePickBtn").addEventListener("click", function(){ $("mergeFileInput").click(); });
$("mergeFileInput").addEventListener("change", function(ev){
  Array.prototype.forEach.call(ev.target.files || [], function(f){
    if(extOf(f.name) === "pdf" || f.type === "application/pdf") mergeFiles.push(f);
  });
  ev.target.value = "";
  $("mergeDownload").classList.add("hidden");
  $("mergeStatus").textContent = "";
  renderMergeList();
});
$("mergeDoBtn").addEventListener("click", function(){
  if(mergeFiles.length < 2) return;
  var btn = $("mergeDoBtn"); btn.disabled = true;
  $("mergeStatus").textContent = t("merging");
  $("mergeDownload").classList.add("hidden");
  ensurePdfLib().then(function(PDFLib){
    return PDFLib.PDFDocument.create().then(function(out){
      var chain = Promise.resolve(), total = 0;
      mergeFiles.forEach(function(f){
        chain = chain.then(function(){
          return f.arrayBuffer().then(function(ab){
            return PDFLib.PDFDocument.load(ab);
          }).then(function(src){
            return out.copyPages(src, src.getPageIndices()).then(function(pages){
              pages.forEach(function(pg){ out.addPage(pg); total++; });
            });
          });
        });
      });
      return chain.then(function(){
        return out.save().then(function(bytes){ return { bytes: bytes, total: total }; });
      });
    });
  }).then(function(res){
    if(mergeUrl) URL.revokeObjectURL(mergeUrl);
    mergeUrl = URL.createObjectURL(new Blob([res.bytes], { type: "application/pdf" }));
    var a = $("mergeDownload");
    a.href = mergeUrl; a.download = "ABM-merged.pdf";
    a.textContent = t("mergeDownload", { n: res.total });
    a.classList.remove("hidden");
    $("mergeStatus").textContent = "";
  }).catch(function(){
    $("mergeStatus").textContent = t("mergeFail");
  }).then(function(){ renderMergeList(); });
});

/* ================= أدوات PDF: تقسيم + ضغط ================= */
var toolsFile = null, toolsBytes = null, toolsPages = 0, toolsUrls = [];
function toolsSetDownload(id, blob, name, label){
  var a = $(id);
  var url = URL.createObjectURL(blob);
  toolsUrls.push(url);
  a.href = url; a.download = name; a.textContent = label;
  a.classList.remove("hidden");
}
function toolsBaseName(){
  return toolsFile ? toolsFile.name.replace(/\.pdf$/i, "") : "ABM";
}
$("pdfToolsBtn").addEventListener("click", function(){
  $("pdfToolsSheet").classList.remove("hidden");
});
$("pdfToolsCloseBtn").addEventListener("click", function(){
  $("pdfToolsSheet").classList.add("hidden");
});
$("toolsPickBtn").addEventListener("click", function(){ $("toolsFileInput").click(); });
$("toolsFileInput").addEventListener("change", function(ev){
  var f = (ev.target.files || [])[0];
  ev.target.value = "";
  if(!f) return;
  toolsFile = f; toolsBytes = null; toolsPages = 0;
  $("splitDoBtn").disabled = true; $("compressDoBtn").disabled = true;
  $("splitDownload").classList.add("hidden");
  $("compressDownload").classList.add("hidden");
  $("toolsStatus").textContent = "";
  $("toolsFileInfo").textContent = f.name + " • " + fmtSize(f.size);
  Promise.all([ensurePdfLib(), f.arrayBuffer()]).then(function(res){
    toolsBytes = res[1];
    return res[0].PDFDocument.load(toolsBytes.slice(0));
  }).then(function(doc){
    toolsPages = doc.getPageCount();
    $("toolsFileInfo").textContent = t("toolsFileInfo",
      { name: f.name, n: toolsPages, size: fmtSize(f.size) });
    $("splitDoBtn").disabled = false;
    $("compressDoBtn").disabled = false;
  }).catch(function(){
    toolsFile = null; toolsBytes = null;
    $("toolsStatus").textContent = t("toolsFail");
  });
});
function parsePageRanges(text, total){
  var out = [], seen = {};
  var parts = String(text || "").split(",");
  for(var i = 0; i < parts.length; i++){
    var part = parts[i].trim();
    if(!part) continue;
    var m = /^(\d+)\s*(?:-\s*(\d+))?$/.exec(part);
    if(!m) return null;
    var a = Number(m[1]), b = m[2] ? Number(m[2]) : a;
    if(a < 1 || b < a || b > total) return null;
    for(var p = a; p <= b; p++) if(!seen[p]){ seen[p] = 1; out.push(p); }
  }
  return out.length ? out : null;
}
$("splitDoBtn").addEventListener("click", function(){
  if(!toolsBytes || !toolsPages) return;
  var each = $("splitEach").checked;
  var pages = each ? null : parsePageRanges($("splitRange").value, toolsPages);
  if(!each && !pages){
    $("toolsStatus").textContent = t("splitBadRange", { n: toolsPages });
    return;
  }
  var btn = $("splitDoBtn"); btn.disabled = true;
  $("toolsStatus").textContent = t("splitting");
  $("splitDownload").classList.add("hidden");
  ensurePdfLib().then(function(PDFLib){
    return PDFLib.PDFDocument.load(toolsBytes.slice(0)).then(function(src){
      if(each){
        var files = [], chain = Promise.resolve();
        src.getPageIndices().forEach(function(idx){
          chain = chain.then(function(){
            return PDFLib.PDFDocument.create().then(function(out){
              return out.copyPages(src, [idx]).then(function(copied){
                out.addPage(copied[0]);
                return out.save();
              }).then(function(bytes){
                files.push({ name: toolsBaseName() + "-page-" + (idx + 1) + ".pdf", data: bytes });
              });
            });
          });
        });
        return chain.then(function(){
          toolsSetDownload("splitDownload", zipStore(files),
            toolsBaseName() + "-pages.zip",
            t("splitDownloadZip", { n: files.length }));
        });
      }
      return PDFLib.PDFDocument.create().then(function(out){
        return out.copyPages(src, pages.map(function(p){ return p - 1; }))
          .then(function(copied){
            copied.forEach(function(pg){ out.addPage(pg); });
            return out.save();
          }).then(function(bytes){
            toolsSetDownload("splitDownload",
              new Blob([bytes], { type: "application/pdf" }),
              toolsBaseName() + "-pages-" + pages.join("-") + ".pdf",
              t("splitDownload", { n: pages.length }));
          });
      });
    });
  }).then(function(){
    $("toolsStatus").textContent = "";
  }).catch(function(){
    $("toolsStatus").textContent = t("toolsFail");
  }).then(function(){ btn.disabled = !toolsBytes; });
});
$("compressDoBtn").addEventListener("click", function(){
  if(!toolsBytes || !toolsFile) return;
  var q = $("compressQuality").value;
  var conf = q === "light" ? { scale: 1.6, quality: 0.82 }
    : q === "strong" ? { scale: 0.8, quality: 0.5 }
    : { scale: 1.15, quality: 0.68 };
  var btn = $("compressDoBtn"); btn.disabled = true;
  $("compressDownload").classList.add("hidden");
  $("toolsStatus").textContent = t("compressing", { i: 0, n: toolsPages });
  var before = toolsFile.size;
  Promise.all([ensurePdfJs(), ensurePdfLib()]).then(function(libs){
    var pdfjs = libs[0], PDFLib = libs[1];
    return pdfjs.getDocument({ data: new Uint8Array(toolsBytes.slice(0)),
      isEvalSupported: false }).promise.then(function(doc){
      return PDFLib.PDFDocument.create().then(function(out){
        var chain = Promise.resolve();
        var indices = [];
        for(var i = 1; i <= doc.numPages; i++) indices.push(i);
        indices.forEach(function(pageNo){
          chain = chain.then(function(){
            $("toolsStatus").textContent =
              t("compressing", { i: pageNo, n: doc.numPages });
            return doc.getPage(pageNo).then(function(page){
              var vp1 = page.getViewport({ scale: 1 });
              var viewport = page.getViewport({ scale: conf.scale });
              var canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.floor(viewport.width));
              canvas.height = Math.max(1, Math.floor(viewport.height));
              var ctx = canvas.getContext("2d");
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              return page.render({ canvasContext: ctx, viewport: viewport }).promise
                .then(function(){
                  return new Promise(function(resolve){
                    canvas.toBlob(resolve, "image/jpeg", conf.quality);
                  });
                }).then(function(blob){
                  return blob.arrayBuffer();
                }).then(function(ab){
                  return out.embedJpg(ab);
                }).then(function(img){
                  var pg = out.addPage([vp1.width, vp1.height]);
                  pg.drawImage(img, { x: 0, y: 0, width: vp1.width, height: vp1.height });
                });
            });
          });
        });
        return chain.then(function(){ return out.save({ useObjectStreams: true }); })
          .then(function(bytes){
            return doc.destroy().catch(function(){}).then(function(){ return bytes; });
          });
      });
    });
  }).then(function(bytes){
    toolsSetDownload("compressDownload",
      new Blob([bytes], { type: "application/pdf" }),
      toolsBaseName() + "-compressed.pdf",
      t("compressDownload", { size: fmtSize(bytes.length) }));
    $("toolsStatus").textContent = t("compressDone",
      { before: fmtSize(before), after: fmtSize(bytes.length) });
  }).catch(function(){
    $("toolsStatus").textContent = t("toolsFail");
  }).then(function(){ btn.disabled = !toolsBytes; });
});

/* ================= بحث واستبدال في نص PDF ================= */
var frMatches = [], frQuery = "", frTimer = null, frSeq = 0;
function frNorm(s){ return String(s || "").normalize("NFKC"); }
function frMeasureFrac(text, upto){
  var cv = frMeasureFrac._cv || (frMeasureFrac._cv =
    document.createElement("canvas").getContext("2d"));
  cv.font = "100px sans-serif";
  var total = cv.measureText(text).width || 1;
  return cv.measureText(text.slice(0, upto)).width / total;
}
function frFindMatches(query){
  var q = frNorm(query).trim();
  if(!q || !pdfState || !pdfState.doc) return Promise.resolve([]);
  var doc = pdfState.doc, matches = [];
  var chain = Promise.resolve();
  var pageNos = [];
  for(var i = 1; i <= doc.numPages; i++) pageNos.push(i);
  pageNos.forEach(function(pageNo){
    chain = chain.then(function(){
      return doc.getPage(pageNo).then(function(page){
        var vp = page.getViewport({ scale: 1 });
        return page.getTextContent().then(function(tc){
          tc.items.forEach(function(item){
            if(!item.str) return;
            var raw = item.str;
            var norm = frNorm(raw);
            var hay = norm.toLowerCase(), needle = q.toLowerCase();
            var tx = window.pdfjsLib.Util.transform(vp.transform, item.transform);
            var fontH = Math.hypot(tx[2], tx[3]);
            if(!fontH) return;
            var itemW = Math.abs(item.width) || fontH * raw.length * 0.5;
            var rtl = /[\u0590-\u08FF\uFB50-\uFEFF]/.test(raw);
            var from = 0, at;
            while((at = hay.indexOf(needle, from)) >= 0){
              /* مواضع تقريبية بتناسب عرض الحروف داخل عنصر النص */
              var f0 = frMeasureFrac(norm, at);
              var f1 = frMeasureFrac(norm, at + needle.length);
              var x = rtl ? tx[4] + (1 - f1) * itemW : tx[4] + f0 * itemW;
              var w = Math.max(fontH * 0.4, (f1 - f0) * itemW);
              matches.push({ page: pageNo, x: x, w: w,
                yTop: tx[5] - fontH, h: fontH,
                fontSize: fontH * 0.92, rtl: rtl, word: query });
              from = at + Math.max(1, needle.length);
            }
          });
        });
      }).catch(function(){});
    });
  });
  return chain.then(function(){ return matches; });
}
function frUpdateCount(){
  var query = $("frFind").value;
  frQuery = query;
  var seq = ++frSeq;
  if(!query.trim()){
    frMatches = [];
    $("frCount").textContent = "";
    $("frOneBtn").disabled = true; $("frAllBtn").disabled = true;
    return;
  }
  $("frCount").textContent = t("frSearching");
  frFindMatches(query).then(function(matches){
    if(seq !== frSeq) return;
    frMatches = matches;
    $("frCount").textContent = matches.length
      ? t("frCount", { n: matches.length }) : t("frNone");
    $("frOneBtn").disabled = !matches.length;
    $("frAllBtn").disabled = !matches.length;
  });
}
function frApply(count){
  var replacement = $("frReplace").value;
  var chosen = frMatches.slice(0, count);
  if(!chosen.length) return;
  var group = "fr" + Date.now();
  chosen.forEach(function(m){
    var holder = viewer.querySelector('.pdf-page[data-page="' + m.page + '"]');
    var pw = holder ? (Number(holder.dataset.pw) || 595) : 595;
    var ph = holder ? (Number(holder.dataset.ph) || 842) : 842;
    var bg = holder && holder.dataset.rendered
      ? sampleBg(holder, Math.max(0, (m.x - 4) / pw), Math.max(0, (m.yTop - 2) / ph))
      : [1, 1, 1];
    var pad = m.fontSize * 0.30;
    pdfEdits.push({ type: replacement ? "replace" : "erase", group: group,
      page: m.page, x: m.x - pad, y: ph - m.yTop - m.h - pad * 0.4,
      w: m.w + pad * 2, h: m.h + pad * 0.8, fontSize: m.fontSize,
      bg: bg, rtl: m.rtl, word: m.word, text: replacement });
  });
  frMatches = frMatches.slice(chosen.length);
  $("frCount").textContent = t("frDone", { n: chosen.length }) +
    (frMatches.length ? " • " + t("frCount", { n: frMatches.length }) : "");
  $("frOneBtn").disabled = !frMatches.length;
  $("frAllBtn").disabled = !frMatches.length;
  renderEditOverlays(); updateEditHint();
}
$("frOpenBtn").addEventListener("click", function(){
  $("frModal").classList.remove("hidden");
  frUpdateCount();
  setTimeout(function(){ $("frFind").focus(); }, 60);
});
$("frCloseBtn").addEventListener("click", function(){
  $("frModal").classList.add("hidden");
});
$("frFind").addEventListener("input", function(){
  clearTimeout(frTimer);
  frTimer = setTimeout(frUpdateCount, 350);
});
$("frOneBtn").addEventListener("click", function(){ frApply(1); });
$("frAllBtn").addEventListener("click", function(){ frApply(frMatches.length); });

/* ================= فتح ملف واحد ================= */
var TEXT_EXTS = ["txt","log","md","markdown","json","csv","tsv","xml","ini","cfg","yaml","yml","srt","vtt","css","js","py","java","c","cpp","sh"];
var IMG_EXTS = ["jpg","jpeg","png","gif","webp","svg","bmp","avif","ico"];
var AUD_EXTS = ["mp3","m4a","ogg","oga","wav","aac","flac","opus"];
var VID_EXTS = ["mp4","webm","mov","m4v","3gp"];

function unsupported(file){
  showViewer(file.name, "doc");
  var url = newBlobUrl(file);
  viewer.innerHTML = '<div class="notice"><div class="big">🤔</div>' +
    "<p><b>" + esc(t("unsupported",{ext:extOf(file.name)||"?"})) + "</b></p>" +
    "<p>" + esc(t("fileSize",{size:fmtSize(file.size)})) + "<br>" + esc(t("downloadHint")) + "</p>" +
    '<a class="btn" href="' + url + '" download="' + esc(file.name) + '">⬇ تحميل الملف</a></div>';
  applyFont();
}

function openFile(file, save){
  if(!file) return;
  currentFile=file;
  destroyPdf();
  revokeBlobs();
  var ext = extOf(file.name), type = file.type || "";
  if(save !== false){ saveLast({ kind:"file", file:file, name:file.name }); saveRecent(file); }
  setStatus(t("opening",{name:file.name}));

  function done(){ setStatus(""); }
  function fail(msg){ setStatus(msg || t("openFail")); }

  if(ext === "html" || ext === "htm" || ext === "xhtml" || type === "text/html"){
    file.arrayBuffer().then(function(ab){
      openHtmlText(decodeText(new Uint8Array(ab)), file.name, null, ""); done();
    }).catch(function(){ fail(); });
    return;
  }
  if(ext === "pdf" || type === "application/pdf"){
    openPdf(file);
    return;
  }
  if(IMG_EXTS.indexOf(ext) >= 0 || type.indexOf("image/") === 0){
    showViewer(file.name, "media");
    viewer.innerHTML = '<div class="media-box"><img alt="' + esc(file.name) + '" src="' + newBlobUrl(file) + '"></div>';
    applyFont(); done(); return;
  }
  if(AUD_EXTS.indexOf(ext) >= 0 || type.indexOf("audio/") === 0){
    showViewer(file.name, "media");
    viewer.innerHTML = '<div class="media-box"><div style="font-size:64px">🎵</div>' +
      '<audio controls src="' + newBlobUrl(file) + '"></audio></div>';
    done(); return;
  }
  if(VID_EXTS.indexOf(ext) >= 0 || type.indexOf("video/") === 0){
    showViewer(file.name, "media");
    viewer.innerHTML = '<div class="media-box"><video controls playsinline src="' + newBlobUrl(file) + '"></video></div>';
    done(); return;
  }
  if(["docx","xlsx","pptx","epub","zip"].indexOf(ext) >= 0){
    file.arrayBuffer().then(function(buf){
      var job = ext === "docx" ? openDocx(buf, file.name)
        : ext === "xlsx" ? openXlsx(buf, file.name)
        : ext === "pptx" ? openPptx(buf, file.name)
        : ext === "epub" ? openEpub(buf, file.name)
        : openZip(buf, file.name);
      return job;
    }).then(done).catch(function(){
      fail(t("readFail"));
      unsupported(file);
    });
    return;
  }
  if(TEXT_EXTS.indexOf(ext) >= 0 || type.indexOf("text/") === 0 || type === "application/json"){
    file.arrayBuffer().then(function(ab){
      var text = decodeText(new Uint8Array(ab));
      if(ext === "txt"){
        var waMsgs = parseWhatsApp(text);
        if(waMsgs.length >= 2 && waMsgs.some(function(m){ return m.sender; })){
          zipMapCache = {};
          renderWhatsApp(waMsgs, waTitle(file.name.replace(/\.txt$/i, ""), file.name), null, null);
          done(); return;
        }
      }
      showViewer(file.name, "doc");
      if(ext === "csv" || ext === "tsv"){
        var firstLine = text.split(/\r?\n/)[0] || "";
        var delim = ext === "tsv" ? "\t"
          : (firstLine.split(";").length > firstLine.split(",").length ? ";" : ",");
        var rows = parseCsv(text, delim);
        var html = '<table dir="auto">' + rows.map(function(r, ri){
          var tag = ri === 0 ? "th" : "td";
          return "<tr>" + r.map(function(c){ return "<" + tag + ">" + esc(c) + "</" + tag + ">"; }).join("") + "</tr>";
        }).join("") + "</table>";
        setDocHtml(html);
      } else if(ext === "md" || ext === "markdown"){
        setDocHtml(mdHtml(text));
      } else if(ext === "json"){
        var pretty = text;
        try{ pretty = JSON.stringify(JSON.parse(text), null, 2); }catch(e){}
        setDocHtml("<pre dir=\"ltr\" style=\"text-align:left\">" + esc(pretty) + "</pre>");
      } else {
        setDocHtml("<pre>" + esc(text) + "</pre>");
      }
      done();
    }).catch(function(){ fail(); });
    return;
  }
  if(ext === "rtf"){
    file.arrayBuffer().then(function(ab){
      var raw = decodeText(new Uint8Array(ab));
      var text = raw.replace(/\\par[d]?\b/g, "\n").replace(/\\'[0-9a-fA-F]{2}/g, "")
        .replace(/\\[a-zA-Z]+-?\d* ?/g, "").replace(/[{}]/g, "");
      showViewer(file.name, "doc");
      setDocHtml("<pre>" + esc(text.trim()) + "</pre>");
      done();
    }).catch(function(){ fail(); });
    return;
  }
  setStatus("");
  unsupported(file);
}

/* ================= البحث ================= */
function clearMarks(doc){
  Array.prototype.forEach.call(doc.querySelectorAll("mark[data-abm]"), function(m){
    m.replaceWith(doc.createTextNode(m.textContent));
  });
}
function highlight(doc, root, query){
  clearMarks(doc);
  var q = query.toLowerCase();
  var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(node){
      var tag = node.parentNode && node.parentNode.nodeName;
      if(tag === "SCRIPT" || tag === "STYLE" || tag === "MARK") return NodeFilter.FILTER_REJECT;
      return node.nodeValue.toLowerCase().indexOf(q) >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  var nodes = [], n;
  while((n = walker.nextNode()) && nodes.length < 2000) nodes.push(n);
  var marks = [];
  nodes.forEach(function(node){
    var text = node.nodeValue, lower = text.toLowerCase(), frag = doc.createDocumentFragment(), i = 0, at;
    while((at = lower.indexOf(q, i)) >= 0 && marks.length < 500){
      if(at > i) frag.appendChild(doc.createTextNode(text.slice(i, at)));
      var mark = doc.createElement("mark");
      mark.setAttribute("data-abm", "1");
      mark.textContent = text.slice(at, at + q.length);
      frag.appendChild(mark);
      marks.push(mark);
      i = at + q.length;
    }
    if(i < text.length) frag.appendChild(doc.createTextNode(text.slice(i)));
    node.parentNode.replaceChild(frag, node);
  });
  return marks;
}
function gotoHit(i){
  if(!hits.length) return;
  hitIndex = ((i % hits.length) + hits.length) % hits.length;
  hits.forEach(function(m, j){ m.classList.toggle("active", j === hitIndex); });
  hits[hitIndex].scrollIntoView({ block:"center", behavior:"smooth" });
  $("searchInfo").textContent = t("resultOf",{i:hitIndex+1,n:hits.length});
}
function doSearch(backwards){
  var q = $("searchInput").value.trim();
  if(!q){ $("searchInfo").textContent = t("typeWord"); return; }
  if(current && current.kind === "media"){
    $("searchInfo").textContent = t("searchUnavailable");
    return;
  }
  if(current && current.kind === "pdf" && pdfState && !pdfState.textReady){
    $("searchInfo").textContent = t("pdfSearchPreparing");
    return;
  }
  if(q === lastQuery && hits.length){ gotoHit(hitIndex + (backwards ? -1 : 1)); return; }
  lastQuery = q;
  var d = frameDoc();
  var doc = d || document;
  var root = d ? d.body : viewer;
  if(!root){ $("searchInfo").textContent = t("searchUnavailable"); return; }
  if(d && !doc.querySelector("style[data-abm]")){
    var st = doc.createElement("style");
    st.setAttribute("data-abm", "1");
    st.textContent = "mark[data-abm]{background:#ffe08a;color:inherit;border-radius:3px}" +
      "mark[data-abm].active{background:#f2a81d;color:#000}";
    (doc.head || doc.body).appendChild(st);
  }
  hits = highlight(doc, root, q);
  if(!hits.length){ $("searchInfo").textContent = t("notFound",{q:q}); hitIndex = -1; return; }
  gotoHit(backwards ? hits.length - 1 : 0);
}


/* ================= تحويل صيغة الملف ================= */
/* كل التحويل بيتم على الجهاز نفسه: الملف ما بيترفعش لأي مكان.
   من خانة «من» لخانة «إلى»: ارفع الملف، دوس حوّل، وبعدين حمّل النتيجة. */
var CONV_INPUTS = ["pdf","docx","xlsx","pptx","epub","html","txt","md","rtf","csv","tsv","json","xml",
  "jpg","png","webp","gif","bmp","svg","avif","mp3","m4a","ogg","wav","aac","flac","opus",
  "mp4","webm","mov","m4v","zip"];
var CONV_DOC_OUT = ["pdf","docx","txt","md","html","rtf","epub","pptx","xlsx","csv","json","zip"];
var CONV_TABLE_OUT = ["xlsx","csv","tsv","json","xml","html","pdf","docx","txt","md","zip"];
function convNormExt(ext){
  ext = String(ext || "").toLowerCase();
  if(ext === "jpeg") return "jpg";
  if(ext === "htm" || ext === "xhtml") return "html";
  if(ext === "markdown") return "md";
  if(ext === "oga") return "ogg";
  return ext;
}
function convCategory(ext){
  ext = convNormExt(ext);
  if(["pdf","docx","pptx","epub","html","txt","md","rtf"].indexOf(ext) >= 0) return "doc";
  if(["xlsx","csv","tsv"].indexOf(ext) >= 0) return "table";
  if(ext === "json" || ext === "xml") return "data";
  if(IMG_EXTS.indexOf(ext) >= 0) return "image";
  if(AUD_EXTS.indexOf(ext) >= 0) return "audio";
  if(VID_EXTS.indexOf(ext) >= 0) return "video";
  if(ext === "zip") return "zip";
  return "binary";
}
function convOutputsFor(ext){
  ext = convNormExt(ext);
  var cat = convCategory(ext), out;
  if(cat === "doc") out = CONV_DOC_OUT.slice();
  else if(cat === "table") out = CONV_TABLE_OUT.slice();
  else if(cat === "data") out = ["json","xml","csv","tsv","xlsx","txt","html","pdf","docx","zip"];
  else if(cat === "image") out = ["png","jpg","webp","pdf","docx","html","svg","zip"];
  else if(cat === "audio") out = ["wav","zip"];
  else if(cat === "video") out = ["jpg","png","wav","zip"];
  else if(cat === "zip") out = ["txt","html"];
  else out = ["zip"];
  return out.filter(function(o){ return o !== ext; });
}
function convMime(ext){
  var table = { pdf:"application/pdf",
    docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",
    epub:"application/epub+zip", html:"text/html", txt:"text/plain", md:"text/markdown",
    rtf:"application/rtf", csv:"text/csv", tsv:"text/tab-separated-values",
    json:"application/json", xml:"application/xml", zip:"application/zip",
    png:"image/png", jpg:"image/jpeg", webp:"image/webp", svg:"image/svg+xml", wav:"audio/wav" };
  return table[ext] || mimeOf("x." + ext);
}
function convBaseName(name){
  var base = String(name || "file").replace(/\.[^.\\/]+$/, "").trim();
  return base || "file";
}
function utf8Bytes(str){ return new TextEncoder().encode(str); }
function bytesToDataUrl(bytes, mime){
  var bin = "", chunk = 0x8000;
  for(var i = 0; i < bytes.length; i += chunk){
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return "data:" + mime + ";base64," + btoa(bin);
}
function dataUrlToBytes(url){
  var comma = url.indexOf(",");
  var bin = atob(url.slice(comma + 1));
  var bytes = new Uint8Array(bin.length);
  for(var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function blobToDataUrl(blob){
  return new Promise(function(resolve, reject){
    var r = new FileReader();
    r.onload = function(){ resolve(r.result); };
    r.onerror = function(){ reject(r.error); };
    r.readAsDataURL(blob);
  });
}

/* ---------- كتابة ZIP (تخزين من غير ضغط، بيفتح في كل حتة) ---------- */
var CRC_TABLE = null;
function crc32(bytes){
  if(!CRC_TABLE){
    CRC_TABLE = [];
    for(var n = 0; n < 256; n++){
      var c = n;
      for(var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      CRC_TABLE[n] = c >>> 0;
    }
  }
  var crc = 0xFFFFFFFF;
  for(var i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files){
  // files: [{name, data:Uint8Array|string}]
  var chunks = [], central = [], offset = 0;
  files.forEach(function(f){
    var nameBytes = utf8Bytes(f.name);
    var data = typeof f.data === "string" ? utf8Bytes(f.data) : f.data;
    var crc = crc32(data);
    var local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // أسماء UTF-8
    local.setUint16(8, 0, true);      // stored
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, data);
    var cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(8, 0x0800, true);
    cen.setUint16(10, 0, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, data.length, true);
    cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameBytes.length, true);
    cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  });
  var centralSize = central.reduce(function(n, c){ return n + c.length; }, 0);
  var end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Blob(chunks.concat(central, [new Uint8Array(end.buffer)]), { type:"application/zip" });
}

/* ---------- نموذج المحتوى: blocks / sheets / slides ---------- */
function textToBlocks(text){
  return String(text || "").replace(/\r\n?/g, "\n").split(/\n{2,}/)
    .map(function(p){ return p.trim(); }).filter(Boolean)
    .map(function(p){ return { type:"p", text:p }; });
}
function blocksToText(blocks){
  return blocks.map(function(b){
    if(b.type === "table") return b.rows.map(function(r){ return r.join("\t"); }).join("\n");
    if(b.type === "slide") return (b.title ? b.title + "\n" : "") + (b.lines || []).join("\n");
    if(b.type === "img") return "";
    return b.text || "";
  }).filter(function(s){ return s.trim(); }).join("\n\n");
}
function blocksToMd(blocks){
  return blocks.map(function(b){
    if(b.type === "h") return new Array((b.level || 1) + 1).join("#") + " " + b.text;
    if(b.type === "table"){
      if(!b.rows.length) return "";
      var head = "| " + b.rows[0].join(" | ") + " |";
      var sep = "| " + b.rows[0].map(function(){ return "---"; }).join(" | ") + " |";
      var rest = b.rows.slice(1).map(function(r){ return "| " + r.join(" | ") + " |"; });
      return [head, sep].concat(rest).join("\n");
    }
    if(b.type === "slide") return "## " + (b.title || "") + "\n\n" +
      (b.lines || []).map(function(l){ return "- " + l; }).join("\n");
    if(b.type === "img") return "![](" + b.dataUrl + ")";
    return b.text || "";
  }).filter(function(s){ return s.trim(); }).join("\n\n");
}
function blocksToHtmlBody(blocks){
  return blocks.map(function(b){
    if(b.type === "h") return "<h" + (b.level || 1) + ">" + esc(b.text) + "</h" + (b.level || 1) + ">";
    if(b.type === "table") return "<table>" + b.rows.map(function(r, ri){
      var tag = ri === 0 ? "th" : "td";
      return "<tr>" + r.map(function(c){ return "<" + tag + ">" + esc(c) + "</" + tag + ">"; }).join("") + "</tr>";
    }).join("") + "</table>";
    if(b.type === "slide") return "<section><h2>" + esc(b.title || "") + "</h2>" +
      (b.lines || []).map(function(l){ return "<p>" + esc(l) + "</p>"; }).join("") +
      (b.images || []).map(function(u){ return '<p><img src="' + u + '" alt=""></p>'; }).join("") + "</section>";
    if(b.type === "img") return '<p><img src="' + b.dataUrl + '" alt=""></p>';
    return "<p>" + esc(b.text || "").replace(/\n/g, "<br>") + "</p>";
  }).join("\n");
}
function htmlDocument(title, blocks){
  var rtl = /[\u0600-\u06FF]/.test(blocksToText(blocks).slice(0, 2000));
  return '<!doctype html>\n<html lang="' + (rtl ? "ar" : "en") + '" dir="' + (rtl ? "rtl" : "ltr") + '">' +
    '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + esc(title) + "</title><style>body{font-family:system-ui,Tahoma,sans-serif;line-height:1.9;" +
    "max-width:820px;margin:24px auto;padding:0 18px}img{max-width:100%;height:auto}" +
    "table{border-collapse:collapse;width:100%}th,td{border:1px solid #bbb;padding:7px 9px;text-align:start}" +
    "th{background:#eef4f8}</style></head><body>\n" + blocksToHtmlBody(blocks) + "\n</body></html>";
}
function sheetsToBlocks(sheets){
  var blocks = [];
  sheets.forEach(function(sheet){
    if(sheets.length > 1) blocks.push({ type:"h", level:2, text:sheet.name });
    blocks.push({ type:"table", rows:sheet.rows });
  });
  return blocks;
}
function blocksToSheets(blocks, title){
  var sheets = [], current = null;
  blocks.forEach(function(b){
    if(b.type === "table"){
      sheets.push({ name:(current || title || "Sheet") + (sheets.length ? " " + (sheets.length + 1) : ""), rows:b.rows });
      current = null;
    } else if(b.type === "h"){
      current = b.text.slice(0, 28);
      sheets.push({ name:current, rows:[[b.text]] });
    } else if(b.type === "slide"){
      sheets.push({ name:(b.title || "Slide").slice(0, 28),
        rows:[[b.title || ""]].concat((b.lines || []).map(function(l){ return [l]; })) });
    } else if(b.text){
      if(!sheets.length) sheets.push({ name:title || "Sheet", rows:[] });
      sheets[sheets.length - 1].rows.push([b.text]);
    }
  });
  if(!sheets.length) sheets.push({ name:title || "Sheet", rows:[[""]] });
  sheets.forEach(function(s, i){ s.name = (s.name || ("Sheet" + (i + 1))).replace(/[\\/?*\[\]:]/g, " ").slice(0, 31) || ("Sheet" + (i + 1)); });
  return sheets;
}
function rowsToCsv(rows, delim){
  return rows.map(function(r){
    return r.map(function(c){
      var s = String(c == null ? "" : c);
      return /["\n\r]/.test(s) || s.indexOf(delim) >= 0 ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(delim);
  }).join("\r\n");
}
function rowsToObjects(rows){
  if(!rows.length) return [];
  var head = rows[0].map(function(h, i){ return String(h || ("col" + (i + 1))); });
  return rows.slice(1).map(function(r){
    var o = {};
    head.forEach(function(h, i){ o[h] = r[i] == null ? "" : r[i]; });
    return o;
  });
}
function objectsToRows(data){
  if(Array.isArray(data) && data.length && data.every(function(x){ return x && typeof x === "object" && !Array.isArray(x); })){
    var keys = [];
    data.forEach(function(o){ Object.keys(o).forEach(function(k){ if(keys.indexOf(k) < 0) keys.push(k); }); });
    return [keys].concat(data.map(function(o){
      return keys.map(function(k){
        var v = o[k];
        return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v));
      });
    }));
  }
  if(Array.isArray(data)) return data.map(function(x){ return [typeof x === "object" ? JSON.stringify(x) : String(x)]; });
  if(data && typeof data === "object"){
    return Object.keys(data).map(function(k){
      var v = data[k];
      return [k, typeof v === "object" ? JSON.stringify(v) : String(v)];
    });
  }
  return [[String(data)]];
}

/* ---------- استخراج المحتوى من كل صيغة ---------- */
function zipEntryDataUrl(buf, map, path){
  var e = map[path];
  if(!e) return Promise.resolve(null);
  return extractEntry(buf, e).then(function(ab){
    return bytesToDataUrl(new Uint8Array(ab), mimeOf(path));
  }).catch(function(){ return null; });
}
function docxParaBlock(p, rels, buf, map){
  var styleEl = firstEl(p, "pStyle");
  var style = styleEl ? (attr(styleEl, "val") || "") : "";
  var text = "";
  var imgJobs = [];
  els(p, "r").forEach(function(r){
    els(r, "t").forEach(function(t){ text += t.textContent; });
    if(firstEl(r, "tab")) text += "\t";
    if(firstEl(r, "br")) text += "\n";
    els(r, "blip").forEach(function(blip){
      var embed = attr(blip, "embed");
      if(embed && rels[embed]) imgJobs.push(zipEntryDataUrl(buf, map, rels[embed]));
    });
  });
  if(!text && !imgJobs.length) text = xmlText(p, "t");
  return Promise.all(imgJobs).then(function(urls){
    var blocks = [];
    var h = /heading\s*([1-6])/i.exec(style) || /عنوان\s*([1-6])/i.exec(style);
    if(text.trim()) blocks.push(h ? { type:"h", level:Number(h[1]), text:text.trim() }
                                  : { type:"p", text:text.trim() });
    urls.filter(Boolean).forEach(function(u){ blocks.push({ type:"img", dataUrl:u }); });
    return blocks;
  });
}
function extractDocx(buf){
  var map = zipMap(buf);
  return Promise.all([
    entryText(buf, map, "word/document.xml"),
    relsMap(buf, map, "word/_rels/document.xml.rels", "word")
  ]).then(function(res){
    if(!res[0]) throw new Error("docx");
    var body = firstEl(parseXml(res[0]), "body");
    var jobs = [];
    Array.prototype.forEach.call(body.children, function(node){
      if(node.localName === "p"){
        jobs.push(docxParaBlock(node, res[1], buf, map));
      } else if(node.localName === "tbl"){
        var rowJobs = els(node, "tr").map(function(tr){
          return Promise.all(els(tr, "tc").map(function(tc){
            return Promise.all(els(tc, "p").map(function(p){ return docxParaBlock(p, res[1], buf, map); }))
              .then(function(cellBlocks){
                return cellBlocks.reduce(function(a, b){ return a.concat(b); }, [])
                  .map(function(b){ return b.text || ""; }).join("\n");
              });
          }));
        });
        jobs.push(Promise.all(rowJobs).then(function(rows){ return [{ type:"table", rows:rows }]; }));
      }
    });
    return Promise.all(jobs);
  }).then(function(parts){
    return parts.reduce(function(a, b){ return a.concat(b); }, []);
  });
}
function extractXlsx(buf){
  var map = zipMap(buf);
  return Promise.all([
    entryText(buf, map, "xl/workbook.xml"),
    relsMap(buf, map, "xl/_rels/workbook.xml.rels", "xl"),
    entryText(buf, map, "xl/sharedStrings.xml")
  ]).then(function(res){
    if(!res[0]) throw new Error("xlsx");
    var shared = [];
    if(res[2]) els(parseXml(res[2]), "si").forEach(function(si){ shared.push(xmlText(si, "t")); });
    var sheets = els(parseXml(res[0]), "sheet").map(function(s){
      return { name:s.getAttribute("name") || "Sheet", path:res[1][attr(s, "id")] };
    }).filter(function(s){ return s.path && map[s.path]; });
    if(!sheets.length) throw new Error("xlsx");
    return Promise.all(sheets.map(function(sheet){
      return entryText(buf, map, sheet.path).then(function(text){
        var rows = els(parseXml(text), "row").map(function(row){
          var cells = [];
          els(row, "c").forEach(function(c){
            var idx = colIndex(c.getAttribute("r"));
            var ct = c.getAttribute("t"), val = "";
            if(ct === "s"){ var v = firstEl(c, "v"); val = v ? (shared[Number(v.textContent)] || "") : ""; }
            else if(ct === "inlineStr"){ val = xmlText(c, "t"); }
            else if(ct === "b"){ var bv = firstEl(c, "v"); val = bv && bv.textContent === "1" ? "TRUE" : "FALSE"; }
            else { var vv = firstEl(c, "v"); val = vv ? vv.textContent : xmlText(c, "t"); }
            cells[idx] = val;
          });
          for(var i = 0; i < cells.length; i++) if(cells[i] == null) cells[i] = "";
          return cells;
        });
        return { name:sheet.name, rows:rows };
      });
    }));
  });
}
function extractPptx(buf){
  var map = zipMap(buf);
  var slides = Object.keys(map).filter(function(p){ return /^ppt\/slides\/slide\d+\.xml$/.test(p); })
    .sort(function(a, b){ return Number(/\d+/.exec(a.split("/").pop())[0]) - Number(/\d+/.exec(b.split("/").pop())[0]); });
  if(!slides.length) return Promise.reject(new Error("pptx"));
  return Promise.all(slides.map(function(path, i){
    var relsName = "ppt/slides/_rels/" + path.split("/").pop() + ".rels";
    return Promise.all([entryText(buf, map, path), relsMap(buf, map, relsName, "ppt/slides")])
      .then(function(res){
        var doc = parseXml(res[0]);
        var paras = els(doc, "p").map(function(p){ return xmlText(p, "t").trim(); }).filter(Boolean);
        var imgJobs = els(doc, "blip").map(function(blip){
          var embed = attr(blip, "embed");
          return embed && res[1][embed] ? zipEntryDataUrl(buf, map, res[1][embed]) : Promise.resolve(null);
        });
        return Promise.all(imgJobs).then(function(urls){
          return { type:"slide", title:paras[0] || ("Slide " + (i + 1)),
                   lines:paras.slice(1), images:urls.filter(Boolean) };
        });
      });
  }));
}
function htmlToBlocks(html){
  var doc = new DOMParser().parseFromString(html, "text/html");
  var blocks = [];
  function walk(node){
    Array.prototype.forEach.call(node.children || [], function(el){
      var tag = el.tagName.toLowerCase();
      if(/^h[1-6]$/.test(tag)){
        var ht = el.textContent.trim();
        if(ht) blocks.push({ type:"h", level:Number(tag[1]), text:ht });
      } else if(tag === "p" || tag === "li" || tag === "blockquote" || tag === "pre"){
        var imgs = el.querySelectorAll ? el.querySelectorAll("img") : [];
        var txt = el.textContent.replace(/\s+\n/g, "\n").trim();
        if(txt) blocks.push({ type:"p", text:txt });
        Array.prototype.forEach.call(imgs, function(img){
          var src = img.getAttribute("src") || "";
          if(src.indexOf("data:image/") === 0) blocks.push({ type:"img", dataUrl:src });
        });
      } else if(tag === "table"){
        var rows = Array.prototype.map.call(el.querySelectorAll("tr"), function(tr){
          return Array.prototype.map.call(tr.querySelectorAll("th,td"), function(td){
            return td.textContent.trim();
          });
        });
        if(rows.length) blocks.push({ type:"table", rows:rows });
      } else if(tag === "img"){
        var src2 = el.getAttribute("src") || "";
        if(src2.indexOf("data:image/") === 0) blocks.push({ type:"img", dataUrl:src2 });
      } else if(tag !== "script" && tag !== "style" && tag !== "head"){
        walk(el);
      }
    });
  }
  if(doc.body) walk(doc.body);
  if(!blocks.length){
    var plain = doc.body ? doc.body.textContent.trim() : "";
    if(plain) blocks = textToBlocks(plain);
  }
  return blocks;
}
function extractEpub(buf){
  var map = zipMap(buf);
  return entryText(buf, map, "META-INF/container.xml").then(function(container){
    if(!container) throw new Error("epub");
    var root = firstEl(parseXml(container), "rootfile");
    var opfPath = root && root.getAttribute("full-path");
    if(!opfPath || !map[opfPath]) throw new Error("epub");
    var opfDir = dirOf(opfPath);
    return entryText(buf, map, opfPath).then(function(opfText){
      var opf = parseXml(opfText), manifest = {};
      els(opf, "item").forEach(function(item){
        manifest[item.getAttribute("id")] = resolvePath(opfDir, item.getAttribute("href") || "");
      });
      var spine = els(opf, "itemref").map(function(r){ return manifest[r.getAttribute("idref")]; })
        .filter(function(p){ return p && map[p]; });
      if(!spine.length) throw new Error("epub");
      return Promise.all(spine.map(function(path){
        return entryText(buf, map, path).then(function(text){
          var doc = new DOMParser().parseFromString(text || "", "text/html");
          var jobs = [];
          Array.prototype.forEach.call(doc.querySelectorAll("img[src]"), function(img){
            var imgPath = resolvePath(dirOf(path), img.getAttribute("src"));
            jobs.push(zipEntryDataUrl(buf, map, imgPath).then(function(url){
              if(url) img.setAttribute("src", url);
            }));
          });
          return Promise.all(jobs).then(function(){
            return htmlToBlocks(doc.body ? doc.body.innerHTML : "");
          });
        });
      }));
    });
  }).then(function(chapters){
    return chapters.reduce(function(a, b){ return a.concat(b); }, []);
  });
}
function rtfToText(raw){
  return raw
    .replace(/\\u(-?\d+)\??/g, function(m, n){
      var code = Number(n); if(code < 0) code += 65536;
      return String.fromCharCode(code);
    })
    .replace(/\\par[d]?\b/g, "\n")
    .replace(/\\'[0-9a-fA-F]{2}/g, function(m){
      return String.fromCharCode(parseInt(m.slice(2), 16));
    })
    .replace(/\\[a-zA-Z]+-?\d* ?/g, "")
    .replace(/[{}]/g, "")
    .replace(/\n{3,}/g, "\n\n").trim();
}
function xmlToObject(node){
  var obj = {}, hasChild = false;
  Array.prototype.forEach.call(node.children || [], function(child){
    hasChild = true;
    var val = xmlToObject(child);
    if(obj[child.localName] === undefined) obj[child.localName] = val;
    else if(Array.isArray(obj[child.localName])) obj[child.localName].push(val);
    else obj[child.localName] = [obj[child.localName], val];
  });
  var text = "";
  Array.prototype.forEach.call(node.childNodes || [], function(n){
    if(n.nodeType === 3) text += n.textContent;
  });
  text = text.trim();
  if(!hasChild) return text;
  if(text) obj["#text"] = text;
  return obj;
}

/* ---------- استخراج نص PDF (من غير أي مكتبة خارجية) ---------- */
function pdfLatin1(bytes){
  var out = "", chunk = 0x8000;
  for(var i = 0; i < bytes.length; i += chunk){
    out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return out;
}
function pdfInflate(bytes){
  if(typeof DecompressionStream === "undefined") return Promise.reject(new Error("inflate"));
  function tryFormat(fmt){
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(fmt));
    return new Response(stream).arrayBuffer().then(function(ab){ return new Uint8Array(ab); });
  }
  return tryFormat("deflate").catch(function(){ return tryFormat("deflate-raw"); });
}
function pdfStreams(bytes){
  var raw = pdfLatin1(bytes);
  var streams = [], re = /stream\r?\n/g, m;
  while((m = re.exec(raw))){
    var start = m.index + m[0].length;
    var end = raw.indexOf("endstream", start);
    if(end < 0) break;
    var dictStart = Math.max(0, m.index - 1200);
    var dict = raw.slice(dictStart, m.index);
    var dataEnd = end;
    if(raw[dataEnd - 1] === "\n") dataEnd--;
    if(raw[dataEnd - 1] === "\r") dataEnd--;
    streams.push({ dict:dict, data:bytes.subarray(start, dataEnd) });
    re.lastIndex = end + 9;
  }
  return streams;
}
function pdfDecodeStream(stream){
  if(/FlateDecode/.test(stream.dict)) return pdfInflate(stream.data).catch(function(){ return null; });
  if(/\/Filter/.test(stream.dict)) return Promise.resolve(null); // صيغ ضغط تانية مش مدعومة
  return Promise.resolve(stream.data);
}
function pdfParseCMap(text, map){
  var bfchar = /beginbfchar([\s\S]*?)endbfchar/g, m;
  while((m = bfchar.exec(text))){
    var pair = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g, p;
    while((p = pair.exec(m[1]))) map[p[1].toUpperCase()] = p[2].toUpperCase();
  }
  var bfrange = /beginbfrange([\s\S]*?)endbfrange/g;
  while((m = bfrange.exec(text))){
    var lines = m[1].split(/\n/);
    lines.forEach(function(line){
      var range = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/.exec(line);
      if(range){
        var from = parseInt(range[1], 16), to = parseInt(range[2], 16), dst = parseInt(range[3], 16);
        var width = range[1].length;
        for(var code = from; code <= to && code - from < 4096; code++){
          var key = code.toString(16).toUpperCase();
          while(key.length < width) key = "0" + key;
          map[key] = (dst + (code - from)).toString(16).toUpperCase();
        }
        return;
      }
      var arr = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*\[([^\]]*)\]/.exec(line);
      if(arr){
        var start = parseInt(arr[1], 16), width2 = arr[1].length;
        var values = arr[3].match(/<([0-9A-Fa-f]+)>/g) || [];
        values.forEach(function(v, i){
          var key = (start + i).toString(16).toUpperCase();
          while(key.length < width2) key = "0" + key;
          map[key] = v.replace(/[<>]/g, "").toUpperCase();
        });
      }
    });
  }
}
function pdfHexToText(hex, cmap, codeLen){
  hex = hex.replace(/\s+/g, "");
  if(hex.length % 2) hex += "0";
  var bytes = [];
  for(var i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.substr(i, 2), 16));
  // جرّب خريطة ToUnicode بأكواد 2 بايت وبعدين 1 بايت
  function viaCmap(size){
    var out = "", hits = 0, total = 0;
    for(var j = 0; j + size * 2 <= hex.length; j += size * 2){
      total++;
      var code = hex.substr(j, size * 2).toUpperCase();
      var uni = cmap[code];
      if(uni){
        hits++;
        var expanded = "";
        for(var k = 0; k + 4 <= uni.length; k += 4){
          expanded += String.fromCharCode(parseInt(uni.substr(k, 4), 16));
        }
        // توسعة رمز واحد لأكثر من حرف (مثل «لا») تتعلم كوحدة واحدة
        out += expanded.length > 1 ? "\uE000" + expanded + "\uE001" : expanded;
      } else {
        out += String.fromCharCode(parseInt(code, 16) & 0xFF);
      }
    }
    return { text:out, ratio: total ? hits / total : 0 };
  }
  if(codeLen === 1 || codeLen === 2){
    var sized = viaCmap(codeLen);
    if(sized.ratio > 0.3) return sized.text;
    if(codeLen === 1) return bytes.map(function(b){ return String.fromCharCode(b); }).join("");
  }
  var two = viaCmap(2), one = viaCmap(1);
  if(two.ratio > 0.4 && two.ratio >= one.ratio) return two.text;
  if(one.ratio > 0.4) return one.text;
  // UTF-16BE
  if(bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF){
    var u = "";
    for(var a = 2; a + 1 < bytes.length; a += 2) u += String.fromCharCode((bytes[a] << 8) | bytes[a + 1]);
    return u;
  }
  var zeros = bytes.filter(function(b, idx){ return idx % 2 === 0 && b === 0; }).length;
  if(bytes.length >= 4 && zeros > bytes.length / 4){
    var u2 = "";
    for(var b2 = 0; b2 + 1 < bytes.length; b2 += 2) u2 += String.fromCharCode((bytes[b2] << 8) | bytes[b2 + 1]);
    return u2;
  }
  return bytes.map(function(b){ return String.fromCharCode(b); }).join("");
}
function pdfLiteralToText(literal, cmap, codeLen){
  var bytes = [];
  for(var i = 0; i < literal.length; i++){
    var c = literal[i];
    if(c === "\\" && i + 1 < literal.length){
      var next = literal[++i];
      if(next === "n") bytes.push(10);
      else if(next === "r") bytes.push(13);
      else if(next === "t") bytes.push(9);
      else if(next === "b") bytes.push(8);
      else if(next === "f") bytes.push(12);
      else if(next === "(" || next === ")" || next === "\\") bytes.push(next.charCodeAt(0));
      else if(/[0-7]/.test(next)){
        var oct = next;
        while(oct.length < 3 && i + 1 < literal.length && /[0-7]/.test(literal[i + 1])) oct += literal[++i];
        bytes.push(parseInt(oct, 8) & 0xFF);
      } else if(next !== "\n" && next !== "\r") bytes.push(next.charCodeAt(0) & 0xFF);
    } else {
      bytes.push(c.charCodeAt(0) & 0xFF);
    }
  }
  var hex = bytes.map(function(b){ return (b < 16 ? "0" : "") + b.toString(16); }).join("");
  return pdfHexToText(hex, cmap, codeLen);
}
function pdfContentText(content, cmap){
  var out = "";
  var tokenRe = /\((?:\\.|[^\\()])*\)|<([0-9A-Fa-f\s]+)>|\[((?:[^\[\]]|\((?:\\.|[^\\()])*\))*)\]\s*TJ|(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(Td|TD)|\b(Tj|TJ|'|"|T\*|ET)\b/g;
  var m, pending = [];
  function flushPending(){
    if(pending.length){ out += pending.join(""); pending = []; }
  }
  while((m = tokenRe.exec(content))){
    var tok = m[0];
    if(tok.charAt(0) === "("){
      pending.push(pdfLiteralToText(tok.slice(1, -1), cmap));
    } else if(tok.charAt(0) === "<" && m[1] !== undefined){
      pending.push(pdfHexToText(m[1], cmap));
    } else if(tok.charAt(0) === "["){
      var inner = m[2] || "", partRe = /\((?:\\.|[^\\()])*\)|<([0-9A-Fa-f\s]+)>|(-?\d+(?:\.\d+)?)/g, p;
      var line = "";
      while((p = partRe.exec(inner))){
        if(p[0].charAt(0) === "(") line += pdfLiteralToText(p[0].slice(1, -1), cmap);
        else if(p[0].charAt(0) === "<") line += pdfHexToText(p[1], cmap);
        else if(p[2] !== undefined && Number(p[2]) < -180) line += " ";
      }
      out += line;
      pending = [];
    } else if(m[5]){
      flushPending();
      if(Math.abs(Number(m[4])) > 2) out += "\n";
    } else if(m[6]){
      if(m[6] === "Tj" || m[6] === "'" || m[6] === '"'){
        if(m[6] !== "Tj") out += "\n";
        flushPending();
      } else if(m[6] === "T*"){
        flushPending(); out += "\n";
      } else if(m[6] === "ET"){
        flushPending(); out += "\n";
      }
    }
  }
  flushPending();
  return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
/* استخراج واعٍ بالخطوط والمواضع: كل خط له خريطة ToUnicode لوحده،
   والنص العربي بيترجع ترتيبه الصح بدل ما يطلع معكوس أو ملخبط. */
function pdfObjects(bytes){
  var raw = pdfLatin1(bytes);
  var objects = {};
  var re = /(\d+)\s+(\d+)\s+obj\b/g, m;
  while((m = re.exec(raw))){
    var num = Number(m[1]);
    var start = re.lastIndex;
    var end = raw.indexOf("endobj", start);
    if(end < 0) break;
    var body = raw.slice(start, end);
    var streamAt = body.indexOf("stream");
    var dict = streamAt >= 0 ? body.slice(0, streamAt) : body;
    var data = null;
    if(streamAt >= 0){
      var dataStart = start + streamAt + 6;
      if(raw[dataStart] === "\r") dataStart++;
      if(raw[dataStart] === "\n") dataStart++;
      var dataEnd = raw.indexOf("endstream", dataStart);
      if(dataEnd >= 0){
        var trimmed = dataEnd;
        if(raw[trimmed - 1] === "\n") trimmed--;
        if(raw[trimmed - 1] === "\r") trimmed--;
        data = bytes.subarray(dataStart, trimmed);
      }
    }
    objects[num] = { num:num, dict:dict, data:data, decoded:undefined };
    re.lastIndex = end + 6;
  }
  return objects;
}
function pdfDecodeObject(obj){
  if(!obj || !obj.data) return Promise.resolve(null);
  if(obj.decoded !== undefined) return Promise.resolve(obj.decoded);
  return pdfDecodeStream({ dict:obj.dict, data:obj.data }).then(function(data){
    obj.decoded = data;
    return data;
  });
}
function pdfRefOf(dict, key){
  var m = new RegExp("/" + key + "\\s+(\\d+)\\s+\\d+\\s+R").exec(dict || "");
  return m ? Number(m[1]) : null;
}
function pdfExpandObjectStreams(objects){
  var jobs = Object.keys(objects).map(function(key){
    var obj = objects[key];
    if(!/\/Type\s*\/ObjStm/.test(obj.dict)) return Promise.resolve();
    return pdfDecodeObject(obj).then(function(data){
      if(!data) return;
      var firstMatch = /\/First\s+(\d+)/.exec(obj.dict);
      if(!firstMatch) return;
      var first = Number(firstMatch[1]);
      var header = pdfLatin1(data.subarray(0, first)).trim().split(/\s+/).map(Number);
      var text = pdfLatin1(data);
      for(var i = 0; i + 1 < header.length; i += 2){
        var num = header[i], offset = header[i + 1];
        var next = i + 3 < header.length ? header[i + 3] : data.length - first;
        if(!objects[num]){
          objects[num] = { num:num, dict:text.slice(first + offset, first + next),
                           data:null, decoded:undefined };
        }
      }
    }).catch(function(){});
  });
  return Promise.all(jobs).then(function(){ return objects; });
}
function pdfFontMaps(objects){
  var fontObjects = Object.keys(objects).map(function(k){ return objects[k]; })
    .filter(function(o){ return /\/Type\s*\/Font\b/.test(o.dict) || /\/Subtype\s*\/(Type0|TrueType|Type1|CIDFontType[02])\b/.test(o.dict); });
  return Promise.all(fontObjects.map(function(font){
    var toUnicode = pdfRefOf(font.dict, "ToUnicode");
    var codeLen = /\/Subtype\s*\/(Type0|CIDFontType[02])\b/.test(font.dict) ? 2 : 1;
    if(!toUnicode || !objects[toUnicode]){
      font.cmap = {}; font.codeLen = codeLen;
      return Promise.resolve();
    }
    return pdfDecodeObject(objects[toUnicode]).then(function(data){
      var cmap = {};
      if(data){
        var text = pdfLatin1(data);
        pdfParseCMap(text, cmap);
        var space = /begincodespacerange\s*<([0-9A-Fa-f]+)>/.exec(text);
        if(space) codeLen = Math.max(1, space[1].length / 2);
      }
      font.cmap = cmap; font.codeLen = codeLen;
    }).catch(function(){ font.cmap = {}; font.codeLen = codeLen; });
  })).then(function(){ return fontObjects; });
}
function pdfPageFonts(objects, page){
  var fonts = {};
  function collect(dictText){
    if(!dictText) return;
    var re = /\/([A-Za-z0-9_.-]+)\s+(\d+)\s+\d+\s+R/g, m;
    while((m = re.exec(dictText))){
      var target = objects[Number(m[2])];
      if(target && target.cmap !== undefined) fonts[m[1]] = target;
    }
  }
  var resourcesRef = pdfRefOf(page.dict, "Resources");
  var resources = resourcesRef && objects[resourcesRef] ? objects[resourcesRef].dict : page.dict;
  var fontRef = pdfRefOf(resources, "Font");
  if(fontRef && objects[fontRef]) collect(objects[fontRef].dict);
  var inline = /\/Font\s*<<([\s\S]*?)>>/.exec(resources);
  if(inline) collect(inline[1]);
  if(!Object.keys(fonts).length){
    // موارد موروثة من شجرة الصفحات أو أسماء عامة
    Object.keys(objects).forEach(function(k){ collect(objects[k].dict); });
  }
  return fonts;
}
function pdfContentFragments(content, fonts){
  var fragments = [];
  var x = 0, y = 0, fontName = null, fontSize = 12, leading = 14;
  var tokenRe = /\/([A-Za-z0-9_.-]+)\s+(-?\d+(?:\.\d+)?)\s+Tf|(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(Td|TD)|(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+Tm|(-?\d+(?:\.\d+)?)\s+TL|\bBT\b|\bT\*|\[(?:[^\[\]]|\((?:\\.|[^\\()])*\))*\]\s*TJ|\((?:\\.|[^\\()])*\)\s*(?:Tj|'|")|<[0-9A-Fa-f\s]+>\s*(?:Tj|'|")/g;
  var m;
  function decodeStringToken(tok){
    var font = fonts[fontName];
    var cmap = font ? (font.cmap || {}) : {};
    var codeLen = font ? font.codeLen : undefined;
    if(tok.charAt(0) === "("){
      var close = tok.lastIndexOf(")");
      return pdfLiteralToText(tok.slice(1, close), cmap, codeLen);
    }
    var hex = /<([0-9A-Fa-f\s]+)>/.exec(tok);
    return hex ? pdfHexToText(hex[1], cmap, codeLen) : "";
  }
  while((m = tokenRe.exec(content))){
    var tok = m[0];
    if(m[1] !== undefined){ fontName = m[1]; fontSize = Number(m[2]) || 12; }
    else if(m[5]){ x += Number(m[3]); y += Number(m[4]); }
    else if(m[11] !== undefined){ x = Number(m[10]); y = Number(m[11]); }
    else if(m[12] !== undefined){ leading = Number(m[12]) || leading; }
    else if(tok === "BT"){ x = 0; y = 0; }
    else if(tok === "T*"){ y -= leading; }
    else if(tok.charAt(0) === "["){
      var inner = tok.slice(1, tok.lastIndexOf("]"));
      var partRe = /\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f\s]+>|(-?\d+(?:\.\d+)?)/g, p, line = "";
      while((p = partRe.exec(inner))){
        if(p[0].charAt(0) === "(" || p[0].charAt(0) === "<") line += decodeStringToken(p[0]);
        else if(p[1] !== undefined && Number(p[1]) < -180) line += " ";
      }
      if(line) fragments.push({ x:x, y:y, size:fontSize, text:line });
      x += line.length * fontSize * 0.5;
    } else {
      var text = decodeStringToken(tok);
      if(text) fragments.push({ x:x, y:y, size:fontSize, text:text });
      x += text.length * fontSize * 0.5;
    }
  }
  return fragments;
}
function pdfFixArabicFragment(text){
  var trimmed = text.trim();
  var arabic = (trimmed.match(/[\u0600-\u06FF]/g) || []).length;
  var latin = (trimmed.match(/[A-Za-z]/g) || []).length;
  if(arabic && arabic >= latin){
    // الوحدات المعلّمة (مثل «لا») تنعكس كوحدة واحدة لا حرفًا حرفًا
    return trimmed.replace(/\uE000([\s\S]*?)\uE001/g, "\uE002$1\uE003")
      .split("").reverse().join("")
      .replace(/\uE003([\s\S]*?)\uE002/g, function(m, inner){
        return inner.split("").reverse().join("");
      })
      .replace(/[\uE000-\uE003]/g, "");
  }
  return trimmed.replace(/[\uE000-\uE003]/g, "");
}
function pdfFragmentsToText(fragments, pageWidth){
  var lines = [];
  fragments.slice().sort(function(a, b){ return b.y - a.y || a.x - b.x; }).forEach(function(f){
    var line = null;
    for(var i = 0; i < lines.length; i++){
      if(Math.abs(lines[i].y - f.y) <= Math.max(2, f.size * 0.35)){ line = lines[i]; break; }
    }
    if(!line){ line = { y:f.y, items:[] }; lines.push(line); }
    line.items.push(f);
  });
  lines.sort(function(a, b){ return b.y - a.y; });
  var outLines = [];
  var previousY = null, previousSize = 12;
  lines.forEach(function(line){
    var items = line.items.slice().sort(function(a, b){ return a.x - b.x; });
    var allText = items.map(function(f){ return f.text; }).join("");
    var arabic = (allText.match(/[\u0600-\u06FF]/g) || []).length;
    var latin = (allText.match(/[A-Za-z]/g) || []).length;
    var left = Math.min.apply(null, items.map(function(f){ return f.x; }));
    var right = Math.max.apply(null, items.map(function(f){
      return f.x + f.text.length * f.size * 0.5;
    }));
    // سطر عربي قصير محاذي لليمين: ترتيبه المنطقي عكس ترتيب المواضع
    var rtlLine = arabic > latin && pageWidth && right > pageWidth * 0.78 && left > pageWidth * 0.18;
    if(rtlLine) items.reverse();
    var text = "";
    items.forEach(function(f, i){
      var part = pdfFixArabicFragment(f.text);
      if(!part) return;
      if(text){
        var prev = items[i - 1];
        var gap = rtlLine ? (prev.x - (f.x + f.text.length * f.size * 0.5))
                          : (f.x - (prev.x + prev.text.length * prev.size * 0.5));
        var rawSpace = /^\s|\s$/.test(f.text) || /^\s|\s$/.test(prev.text);
        if(gap > 42) text += "\t";
        else if((gap > f.size * 0.22 || rawSpace) && !/\s$/.test(text) &&
                !/^[.،؛؟!:\]]/.test(part)) text += " ";
      }
      text += part;
    });
    text = text.replace(/[ ]{2,}/g, " ").trim();
    if(!text) return;
    if(previousY !== null && previousY - line.y > previousSize * 1.9) outLines.push("");
    outLines.push(text);
    previousY = line.y;
    previousSize = items[0].size || 12;
  });
  return outLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function extractPdfBlocks(buf){
  var bytes = new Uint8Array(buf);
  var objects = pdfObjects(bytes);
  return pdfExpandObjectStreams(objects).then(function(){
    return pdfFontMaps(objects);
  }).then(function(){
    var pages = Object.keys(objects).map(function(k){ return objects[k]; })
      .filter(function(o){ return /\/Type\s*\/Page\b/.test(o.dict) && !/\/Type\s*\/Pages\b/.test(o.dict); })
      .sort(function(a, b){ return a.num - b.num; });
    if(!pages.length) throw new Error("no-pages");
    return Promise.all(pages.map(function(page){
      var contentsRef = pdfRefOf(page.dict, "Contents");
      var contentRefs = [];
      var contentsArray = /\/Contents\s*\[([^\]]*)\]/.exec(page.dict);
      if(contentsArray){
        var refRe = /(\d+)\s+\d+\s+R/g, rm;
        while((rm = refRe.exec(contentsArray[1]))) contentRefs.push(Number(rm[1]));
      } else if(contentsRef) contentRefs.push(contentsRef);
      var media = /\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/.exec(page.dict);
      var pageWidth = media ? Number(media[3]) - Number(media[1]) : 612;
      var fonts = pdfPageFonts(objects, page);
      return Promise.all(contentRefs.map(function(ref){
        return pdfDecodeObject(objects[ref]);
      })).then(function(datas){
        var fragments = [];
        datas.forEach(function(data){
          if(data) fragments = fragments.concat(pdfContentFragments(pdfLatin1(data), fonts));
        });
        return pdfFragmentsToText(fragments, pageWidth);
      });
    }));
  }).then(function(pageTexts){
    var pages = pageTexts.filter(function(t){ return t.replace(/\s/g, "").length >= 2; });
    if(!pages.length) throw new Error("pdf-no-text");
    var blocks = [];
    pages.forEach(function(pageText, i){
      if(pages.length > 1) blocks.push({ type:"h", level:2, text:"— " + (i + 1) + " —" });
      textToBlocks(pageText).forEach(function(b){ blocks.push(b); });
    });
    return blocks;
  }).catch(function(err){
    if(err && err.message === "pdf-no-text") throw err;
    // رجوع للطريقة البسيطة لو بنية الـPDF مختلفة
    var streams = pdfStreams(bytes);
    return Promise.all(streams.map(pdfDecodeStream)).then(function(decoded){
      var cmap = {};
      decoded.forEach(function(data){
        if(!data) return;
        var text = pdfLatin1(data);
        if(/beginbf(char|range)/.test(text)) pdfParseCMap(text, cmap);
      });
      var pages = [];
      decoded.forEach(function(data){
        if(!data) return;
        var text = pdfLatin1(data);
        if(!/\b(Tj|TJ)\b/.test(text)) return;
        var pageText = pdfContentText(text, cmap);
        if(pageText.replace(/\s/g, "").length >= 2) pages.push(pageText);
      });
      if(!pages.length) throw new Error("pdf-no-text");
      var blocks = [];
      pages.forEach(function(pageText, i){
        if(pages.length > 1) blocks.push({ type:"h", level:2, text:"— " + (i + 1) + " —" });
        textToBlocks(pageText).forEach(function(b){ blocks.push(b); });
      });
      return blocks;
    });
  });
}
/* ---------- كتابة DOCX / XLSX / PPTX / EPUB / RTF ---------- */
function imageSize(dataUrl){
  return new Promise(function(resolve){
    var img = new Image();
    img.onload = function(){ resolve({ w:img.naturalWidth || 800, h:img.naturalHeight || 600 }); };
    img.onerror = function(){ resolve({ w:800, h:600 }); };
    img.src = dataUrl;
  });
}
function docxRun(text){
  var rtl = /[\u0600-\u06FF]/.test(text);
  return "<w:r>" + (rtl ? "<w:rPr><w:rtl/></w:rPr>" : "") +
    '<w:t xml:space="preserve">' + esc(text) + "</w:t></w:r>";
}
function docxPara(text, style){
  var rtl = /[\u0600-\u06FF]/.test(text);
  var pPr = "<w:pPr>" + (style ? '<w:pStyle w:val="' + style + '"/>' : "") +
    (rtl ? "<w:bidi/>" : "") + "</w:pPr>";
  var runs = String(text).split("\n").map(function(line, i){
    return (i ? "<w:r><w:br/></w:r>" : "") + docxRun(line);
  }).join("");
  return "<w:p>" + pPr + runs + "</w:p>";
}
function writeDocx(blocks, title){
  var images = [];
  blocks.forEach(function(b){
    if(b.type === "img") images.push(b.dataUrl);
    if(b.type === "slide") (b.images || []).forEach(function(u){ images.push(u); });
  });
  return Promise.all(images.map(imageSize)).then(function(sizes){
    var media = images.map(function(url, i){
      var mime = (/^data:([^;]+);/.exec(url) || [])[1] || "image/png";
      var ext = mime === "image/jpeg" ? "jpg" : mime === "image/gif" ? "gif" :
                mime === "image/bmp" ? "bmp" : mime === "image/webp" ? "webp" : "png";
      return { rid:"rId" + (i + 10), name:"media/image" + (i + 1) + "." + ext, ext:ext,
               bytes:dataUrlToBytes(url), size:sizes[i] };
    });
    var mediaIndex = 0;
    function imagePara(url){
      var item = media[mediaIndex++];
      var maxCx = 5029200; // 5.5 بوصة
      var ratio = item.size.h / Math.max(1, item.size.w);
      var cx = maxCx, cy = Math.round(maxCx * ratio);
      if(cy > 6858000){ cy = 6858000; cx = Math.round(cy / ratio); }
      return "<w:p><w:r><w:drawing>" +
        '<wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">' +
        '<wp:extent cx="' + cx + '" cy="' + cy + '"/>' +
        '<wp:docPr id="' + mediaIndex + '" name="Image ' + mediaIndex + '"/>' +
        '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">' +
        '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
        '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
        '<pic:nvPicPr><pic:cNvPr id="' + mediaIndex + '" name="image' + mediaIndex + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
        '<pic:blipFill><a:blip r:embed="' + item.rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
        '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm>' +
        '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>' +
        "</a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>";
    }
    var body = blocks.map(function(b){
      if(b.type === "h") return docxPara(b.text, "Heading" + Math.min(3, b.level || 1));
      if(b.type === "img") return imagePara(b.dataUrl);
      if(b.type === "table"){
        var rows = b.rows.map(function(r){
          return "<w:tr>" + r.map(function(c){
            return "<w:tc><w:tcPr><w:tcBorders>" +
              ["top","left","bottom","right"].map(function(side){
                return '<w:' + side + ' w:val="single" w:sz="6" w:color="B9CBD6"/>';
              }).join("") + "</w:tcBorders></w:tcPr>" + docxPara(String(c == null ? "" : c)) + "</w:tc>";
          }).join("") + "</w:tr>";
        }).join("");
        return '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/></w:tblPr>' + rows + "</w:tbl>" + docxPara("");
      }
      if(b.type === "slide"){
        return docxPara(b.title || "", "Heading2") +
          (b.lines || []).map(function(l){ return docxPara(l); }).join("") +
          (b.images || []).map(imagePara).join("");
      }
      return docxPara(b.text || "");
    }).join("");
    var exts = {};
    media.forEach(function(item){ exts[item.ext] = item.ext === "jpg" ? "image/jpeg" : "image/" + item.ext; });
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      Object.keys(exts).map(function(e){
        return '<Default Extension="' + e + '" ContentType="' + exts[e] + '"/>';
      }).join("") +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      "</Types>";
    var rootRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      "</Relationships>";
    var docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      media.map(function(item){
        return '<Relationship Id="' + item.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="' + item.name + '"/>';
      }).join("") + "</Relationships>";
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/>' +
      '<w:rPr><w:sz w:val="24"/></w:rPr></w:style>' +
      [1,2,3].map(function(n){
        return '<w:style w:type="paragraph" w:styleId="Heading' + n + '"><w:name w:val="heading ' + n + '"/>' +
          '<w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/></w:pPr>' +
          '<w:rPr><w:b/><w:color w:val="075A86"/><w:sz w:val="' + (36 - n * 4) + '"/></w:rPr></w:style>';
      }).join("") + "</w:styles>";
    var documentXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' +
      body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>' +
      '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>' +
      "</w:body></w:document>";
    var files = [
      { name:"[Content_Types].xml", data:contentTypes },
      { name:"_rels/.rels", data:rootRels },
      { name:"word/document.xml", data:documentXml },
      { name:"word/styles.xml", data:styles },
      { name:"word/_rels/document.xml.rels", data:docRels }
    ];
    media.forEach(function(item){ files.push({ name:"word/" + item.name, data:item.bytes }); });
    return zipStore(files);
  });
}
function colName(idx){
  var name = "";
  idx++;
  while(idx > 0){ var rem = (idx - 1) % 26; name = String.fromCharCode(65 + rem) + name; idx = Math.floor((idx - 1) / 26); }
  return name;
}
function writeXlsx(sheets){
  var sheetFiles = sheets.map(function(sheet, si){
    var rows = sheet.rows.map(function(r, ri){
      var cells = r.map(function(c, ci){
        var ref = colName(ci) + (ri + 1);
        var s = String(c == null ? "" : c);
        if(s !== "" && isFinite(Number(s)) && /^-?\d+(\.\d+)?$/.test(s.trim())){
          return '<c r="' + ref + '"><v>' + s.trim() + "</v></c>";
        }
        return '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + esc(s) + "</t></is></c>";
      }).join("");
      return '<row r="' + (ri + 1) + '">' + cells + "</row>";
    }).join("");
    return { name:"xl/worksheets/sheet" + (si + 1) + ".xml",
      data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        "<sheetData>" + rows + "</sheetData></worksheet>" };
  });
  var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    sheets.map(function(s, i){
      return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
    }).join("") + "</Types>";
  var rootRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    "</Relationships>";
  var workbook = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
    sheets.map(function(s, i){
      return '<sheet name="' + esc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>';
    }).join("") + "</sheets></workbook>";
  var workbookRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    sheets.map(function(s, i){
      return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
    }).join("") + "</Relationships>";
  return zipStore([
    { name:"[Content_Types].xml", data:contentTypes },
    { name:"_rels/.rels", data:rootRels },
    { name:"xl/workbook.xml", data:workbook },
    { name:"xl/_rels/workbook.xml.rels", data:workbookRels }
  ].concat(sheetFiles));
}
function pptxTextBox(id, name, x, y, cx, cy, paras, size, bold, color){
  var rtl = paras.some(function(p){ return /[\u0600-\u06FF]/.test(p); });
  return "<p:sp><p:nvSpPr><p:cNvPr id=\"" + id + "\" name=\"" + name + "\"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>" +
    "<p:spPr><a:xfrm><a:off x=\"" + x + "\" y=\"" + y + "\"/><a:ext cx=\"" + cx + "\" cy=\"" + cy + "\"/></a:xfrm>" +
    "<a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr>" +
    "<p:txBody><a:bodyPr wrap=\"square\"><a:normAutofit/></a:bodyPr><a:lstStyle/>" +
    paras.map(function(p){
      return "<a:p><a:pPr" + (rtl ? ' rtl="1"' : "") + "/><a:r><a:rPr lang=\"ar-EG\" sz=\"" + size + "\"" +
        (bold ? ' b="1"' : "") + "><a:solidFill><a:srgbClr val=\"" + color + "\"/></a:solidFill></a:rPr>" +
        "<a:t>" + esc(p) + "</a:t></a:r></a:p>";
    }).join("") + "</p:txBody></p:sp>";
}
function writePptx(slides, title){
  if(!slides.length) slides = [{ title:title || "ABM", lines:[] }];
  var theme = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="ABM"><a:themeElements>' +
    '<a:clrScheme name="ABM"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>' +
    '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="123A52"/></a:dk2>' +
    '<a:lt2><a:srgbClr val="EEF7FD"/></a:lt2><a:accent1><a:srgbClr val="0B7FB8"/></a:accent1>' +
    '<a:accent2><a:srgbClr val="F2A81D"/></a:accent2><a:accent3><a:srgbClr val="0D93A1"/></a:accent3>' +
    '<a:accent4><a:srgbClr val="075A86"/></a:accent4><a:accent5><a:srgbClr val="5B7180"/></a:accent5>' +
    '<a:accent6><a:srgbClr val="B3261E"/></a:accent6><a:hlink><a:srgbClr val="0B7FB8"/></a:hlink>' +
    '<a:folHlink><a:srgbClr val="075A86"/></a:folHlink></a:clrScheme>' +
    '<a:fontScheme name="ABM"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>' +
    '<a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>' +
    "<a:fmtScheme name=\"ABM\"><a:fillStyleLst>" +
    '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'.repeat(3) + "</a:fillStyleLst>" +
    "<a:lnStyleLst>" + ('<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>').repeat(3) + "</a:lnStyleLst>" +
    "<a:effectStyleLst>" + "<a:effectStyle><a:effectLst/></a:effectStyle>".repeat(3) + "</a:effectStyleLst>" +
    "<a:bgFillStyleLst>" + '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'.repeat(3) + "</a:bgFillStyleLst>" +
    "</a:fmtScheme></a:themeElements></a:theme>";
  var master = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">' +
    "<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>" +
    "<p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/>" +
    "<a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>" +
    '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" ' +
    'accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>' +
    '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>' +
    '<p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>';
  var layout = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">' +
    '<p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>' +
    "<p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/>" +
    "<a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>" +
    "<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>";
  var slideFiles = slides.map(function(slide, i){
    var lines = (slide.lines || []).slice(0, 14);
    var xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
      'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>' +
      '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>' +
      "<p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/>" +
      "<a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr>" +
      pptxTextBox(2, "Title", 685800, 457200, 10820400, 1143000, [slide.title || ""], 3600, true, "075A86") +
      pptxTextBox(3, "Body", 685800, 1828800, 10820400, 4572000, lines.length ? lines : [""], 2200, false, "102A3A") +
      "</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>";
    return { name:"ppt/slides/slide" + (i + 1) + ".xml", data:xml };
  });
  var slideRels = slides.map(function(slide, i){
    return { name:"ppt/slides/_rels/slide" + (i + 1) + ".xml.rels",
      data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>' +
        "</Relationships>" };
  });
  var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>' +
    '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>' +
    '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>' +
    '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>' +
    slides.map(function(s, i){
      return '<Override PartName="/ppt/slides/slide' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>';
    }).join("") + "</Types>";
  var presentation = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">' +
    '<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>' +
    "<p:sldIdLst>" + slides.map(function(s, i){
      return '<p:sldId id="' + (256 + i) + '" r:id="rId' + (i + 2) + '"/>';
    }).join("") + "</p:sldIdLst>" +
    '<p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>';
  var presRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>' +
    slides.map(function(s, i){
      return '<Relationship Id="rId' + (i + 2) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + (i + 1) + '.xml"/>';
    }).join("") +
    '<Relationship Id="rId' + (slides.length + 2) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>' +
    "</Relationships>";
  function relsXml(items){
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + items + "</Relationships>";
  }
  return zipStore([
    { name:"[Content_Types].xml", data:contentTypes },
    { name:"_rels/.rels", data:relsXml('<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>') },
    { name:"ppt/presentation.xml", data:presentation },
    { name:"ppt/_rels/presentation.xml.rels", data:presRels },
    { name:"ppt/slideMasters/slideMaster1.xml", data:master },
    { name:"ppt/slideMasters/_rels/slideMaster1.xml.rels", data:relsXml(
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>') },
    { name:"ppt/slideLayouts/slideLayout1.xml", data:layout },
    { name:"ppt/slideLayouts/_rels/slideLayout1.xml.rels", data:relsXml(
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>') },
    { name:"ppt/theme/theme1.xml", data:theme }
  ].concat(slideFiles, slideRels));
}
function blocksToSlides(blocks, title){
  var slides = [], current = null;
  blocks.forEach(function(b){
    if(b.type === "slide"){ slides.push(b); current = null; return; }
    if(b.type === "h" && (b.level || 1) <= 2){
      current = { type:"slide", title:b.text, lines:[], images:[] };
      slides.push(current);
      return;
    }
    if(!current){
      current = { type:"slide", title:title || "ABM", lines:[], images:[] };
      slides.push(current);
    }
    if(b.type === "img") current.images.push(b.dataUrl);
    else if(b.type === "table") b.rows.forEach(function(r){ current.lines.push(r.join(" | ")); });
    else if(b.text) current.lines.push(b.text);
    if(current.lines.length >= 12) current = null;
  });
  return slides.length ? slides : [{ type:"slide", title:title || "ABM", lines:[], images:[] }];
}
function writeEpub(blocks, title){
  var uid = "abm-" + Date.now();
  var chapter = '<?xml version="1.0" encoding="utf-8"?>' +
    '<html xmlns="http://www.w3.org/1999/xhtml"><head><title>' + esc(title) + "</title>" +
    "<style>body{font-family:serif;line-height:1.8}img{max-width:100%}table{border-collapse:collapse}" +
    "th,td{border:1px solid #999;padding:6px}</style></head><body>" +
    blocksToHtmlBody(blocks) + "</body></html>";
  var opf = '<?xml version="1.0" encoding="utf-8"?>' +
    '<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="2.0">' +
    '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:opf="http://www.idpf.org/2007/opf">' +
    "<dc:title>" + esc(title) + '</dc:title><dc:language>ar</dc:language>' +
    '<dc:identifier id="bookid">' + uid + "</dc:identifier></metadata>" +
    '<manifest><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>' +
    '<item id="chapter" href="chapter.xhtml" media-type="application/xhtml+xml"/></manifest>' +
    '<spine toc="ncx"><itemref idref="chapter"/></spine></package>';
  var ncx = '<?xml version="1.0" encoding="utf-8"?>' +
    '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head>' +
    '<meta name="dtb:uid" content="' + uid + '"/></head><docTitle><text>' + esc(title) + "</text></docTitle>" +
    '<navMap><navPoint id="n1" playOrder="1"><navLabel><text>' + esc(title) + "</text></navLabel>" +
    '<content src="chapter.xhtml"/></navPoint></navMap></ncx>';
  return zipStore([
    { name:"mimetype", data:"application/epub+zip" },
    { name:"META-INF/container.xml", data:'<?xml version="1.0"?>' +
      '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles>' +
      '<rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>' },
    { name:"OEBPS/content.opf", data:opf },
    { name:"OEBPS/toc.ncx", data:ncx },
    { name:"OEBPS/chapter.xhtml", data:chapter }
  ]);
}
function writeRtf(blocks){
  function rtfText(s){
    return String(s).split("").map(function(c){
      var code = c.charCodeAt(0);
      if(c === "\\" || c === "{" || c === "}") return "\\" + c;
      if(c === "\n") return "\\par ";
      if(code > 127) return "\\u" + (code > 32767 ? code - 65536 : code) + "?";
      return c;
    }).join("");
  }
  var body = blocks.map(function(b){
    if(b.type === "table") return b.rows.map(function(r){ return r.join(" | "); }).join("\n");
    if(b.type === "slide") return (b.title || "") + "\n" + (b.lines || []).join("\n");
    return b.text || "";
  }).filter(Boolean).map(function(p){
    return "{\\pard " + rtfText(p) + "\\par}";
  }).join("\n");
  return "{\\rtf1\\ansi\\ansicpg1256\\deff0 {\\fonttbl{\\f0 Arial;}}\\f0\\fs24\n" + body + "\n}";
}

/* ---------- كتابة PDF (صفحات مرسومة، العربي بيظهر صح) ---------- */
function wrapCanvasText(ctx, text, maxWidth){
  var lines = [];
  String(text).split("\n").forEach(function(para){
    var words = para.split(/\s+/).filter(Boolean);
    if(!words.length){ lines.push(""); return; }
    var line = "";
    words.forEach(function(word){
      var test = line ? line + " " + word : word;
      if(ctx.measureText(test).width > maxWidth && line){
        lines.push(line); line = word;
      } else line = test;
      while(ctx.measureText(line).width > maxWidth && line.length > 1){
        var cut = line.length - 1;
        while(cut > 1 && ctx.measureText(line.slice(0, cut)).width > maxWidth) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    });
    if(line) lines.push(line);
  });
  return lines;
}
function renderPdfPages(blocks, title){
  var W = 1240, H = 1754, M = 92, maxW = W - M * 2;
  var pages = [];
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext("2d");
  var y = M;
  function newPage(){
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
    y = M;
  }
  function finishPage(){
    return new Promise(function(resolve){
      canvas.toBlob(function(blob){
        blob.arrayBuffer().then(function(ab){ resolve(new Uint8Array(ab)); });
      }, "image/jpeg", 0.86);
    });
  }
  function ensure(height){
    if(y + height > H - M){
      return finishPage().then(function(page){ pages.push(page); newPage(); });
    }
    return Promise.resolve();
  }
  function drawText(text, size, bold, color, gapAfter){
    ctx.font = (bold ? "700 " : "400 ") + size + "px system-ui, Tahoma, Arial, sans-serif";
    var lines = wrapCanvasText(ctx, text, maxW);
    var lineH = Math.round(size * 1.55);
    var chain = Promise.resolve();
    lines.forEach(function(line){
      chain = chain.then(function(){ return ensure(lineH); }).then(function(){
        var rtl = /[\u0600-\u06FF]/.test(line);
        ctx.font = (bold ? "700 " : "400 ") + size + "px system-ui, Tahoma, Arial, sans-serif";
        ctx.fillStyle = color;
        ctx.direction = rtl ? "rtl" : "ltr";
        ctx.textAlign = rtl ? "right" : "left";
        ctx.fillText(line, rtl ? W - M : M, y + size);
        y += lineH;
      });
    });
    return chain.then(function(){ y += gapAfter || 0; });
  }
  function drawImage(dataUrl){
    return imageSize(dataUrl).then(function(size){
      var w = Math.min(maxW, size.w * 1.6);
      var h = w * size.h / Math.max(1, size.w);
      if(h > H - M * 2){ h = H - M * 2; w = h * size.w / Math.max(1, size.h); }
      return ensure(h + 18).then(function(){
        return new Promise(function(resolve){
          var img = new Image();
          img.onload = function(){
            ctx.drawImage(img, (W - w) / 2, y, w, h);
            y += h + 18;
            resolve();
          };
          img.onerror = function(){ resolve(); };
          img.src = dataUrl;
        });
      });
    });
  }
  function drawTable(rows){
    if(!rows.length) return Promise.resolve();
    var cols = Math.max.apply(null, rows.map(function(r){ return r.length; }).concat([1]));
    var colW = maxW / cols;
    var chain = Promise.resolve();
    rows.forEach(function(row, ri){
      chain = chain.then(function(){
        ctx.font = (ri === 0 ? "700 " : "400 ") + "30px system-ui, Tahoma, Arial, sans-serif";
        var cellLines = [];
        for(var ci = 0; ci < cols; ci++){
          cellLines.push(wrapCanvasText(ctx, String(row[ci] == null ? "" : row[ci]), colW - 22));
        }
        var lineCount = Math.max.apply(null, cellLines.map(function(l){ return l.length; }).concat([1]));
        var rowH = lineCount * 44 + 20;
        return ensure(rowH).then(function(){
          var rtl = /[\u0600-\u06FF]/.test(row.join(" "));
          for(var ci2 = 0; ci2 < cols; ci2++){
            var x = rtl ? W - M - (ci2 + 1) * colW : M + ci2 * colW;
            ctx.fillStyle = ri === 0 ? "#e8f4fc" : "#ffffff";
            ctx.fillRect(x, y, colW, rowH);
            ctx.strokeStyle = "#b9cbd6"; ctx.lineWidth = 2;
            ctx.strokeRect(x, y, colW, rowH);
            ctx.fillStyle = "#102a3a";
            ctx.font = (ri === 0 ? "700 " : "400 ") + "30px system-ui, Tahoma, Arial, sans-serif";
            ctx.direction = rtl ? "rtl" : "ltr";
            ctx.textAlign = rtl ? "right" : "left";
            cellLines[ci2].forEach(function(line, li){
              ctx.fillText(line, rtl ? x + colW - 11 : x + 11, y + 38 + li * 44);
            });
          }
          y += rowH;
        });
      });
    });
    return chain.then(function(){ y += 22; });
  }
  newPage();
  var chain = Promise.resolve();
  if(title) chain = chain.then(function(){ return drawText(title, 44, true, "#075a86", 26); });
  blocks.forEach(function(b){
    chain = chain.then(function(){
      if(b.type === "h") return drawText(b.text, b.level === 1 ? 42 : 36, true, "#075a86", 16);
      if(b.type === "img") return drawImage(b.dataUrl);
      if(b.type === "table") return drawTable(b.rows);
      if(b.type === "slide"){
        return ensure(120).then(function(){
          return drawText(b.title || "", 40, true, "#075a86", 14);
        }).then(function(){
          var inner = Promise.resolve();
          (b.lines || []).forEach(function(line){
            inner = inner.then(function(){ return drawText("• " + line, 32, false, "#102a3a", 8); });
          });
          (b.images || []).forEach(function(url){
            inner = inner.then(function(){ return drawImage(url); });
          });
          return inner;
        });
      }
      return drawText(b.text || "", 32, false, "#102a3a", 18);
    });
  });
  return chain.then(finishPage).then(function(last){
    pages.push(last);
    return pages;
  });
}
function buildPdfFromJpegs(pages){
  // A4: 595x842 نقطة
  var objects = [];
  function addObject(body){ objects.push(body); return objects.length; }
  var catalogId = 1, pagesId = 2;
  objects[0] = null; objects[1] = null;
  var pageIds = [];
  pages.forEach(function(jpeg){
    var imageId = addObject(null);
    var contentId = addObject(null);
    var pageId = addObject(null);
    pageIds.push(pageId);
    var imgHead = "<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 " +
      "/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>\nstream\n";
    objects[imageId - 1] = [utf8Bytes(imgHead), jpeg, utf8Bytes("\nendstream")];
    var content = "q 595 0 0 842 0 0 cm /Im" + imageId + " Do Q";
    objects[contentId - 1] = ["<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream"];
    objects[pageId - 1] = ["<< /Type /Page /Parent " + pagesId + " 0 R /MediaBox [0 0 595 842] " +
      "/Resources << /XObject << /Im" + imageId + " " + imageId + " 0 R >> >> " +
      "/Contents " + contentId + " 0 R >>"];
  });
  objects[catalogId - 1] = ["<< /Type /Catalog /Pages " + pagesId + " 0 R >>"];
  objects[pagesId - 1] = ["<< /Type /Pages /Kids [" +
    pageIds.map(function(id){ return id + " 0 R"; }).join(" ") +
    "] /Count " + pageIds.length + " >>"];
  var chunks = [utf8Bytes("%PDF-1.4\n")];
  var offsets = [0];
  var pos = chunks[0].length;
  objects.forEach(function(body, i){
    offsets.push(pos);
    var head = utf8Bytes((i + 1) + " 0 obj\n");
    chunks.push(head); pos += head.length;
    body.forEach(function(part){
      var bytes = typeof part === "string" ? utf8Bytes(part) : part;
      chunks.push(bytes); pos += bytes.length;
    });
    var tail = utf8Bytes("\nendobj\n");
    chunks.push(tail); pos += tail.length;
  });
  var xrefPos = pos;
  var xref = "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
  for(var i = 1; i <= objects.length; i++){
    var off = String(offsets[i]);
    while(off.length < 10) off = "0" + off;
    xref += off + " 00000 n \n";
  }
  xref += "trailer\n<< /Size " + (objects.length + 1) + " /Root " + catalogId + " 0 R >>\n" +
    "startxref\n" + xrefPos + "\n%%EOF";
  chunks.push(utf8Bytes(xref));
  return new Blob(chunks, { type:"application/pdf" });
}
function writePdf(blocks, title){
  return renderPdfPages(blocks, title).then(buildPdfFromJpegs);
}

/* ---------- صور وصوت وفيديو ---------- */
function loadImageFromBlob(blob){
  return new Promise(function(resolve, reject){
    var url = URL.createObjectURL(blob);
    var img = new Image();
    img.onload = function(){ resolve({ img:img, url:url }); };
    img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error("image")); };
    img.src = url;
  });
}
function canvasToBlob(canvas, mime, quality){
  return new Promise(function(resolve, reject){
    canvas.toBlob(function(blob){
      if(blob && blob.type === mime) resolve(blob);
      else reject(new Error("canvas-format"));
    }, mime, quality);
  });
}
function convertImage(file, to){
  return loadImageFromBlob(file).then(function(loaded){
    var w = loaded.img.naturalWidth || 1024;
    var h = loaded.img.naturalHeight || 1024;
    var scale = Math.min(1, 4096 / Math.max(w, h));
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    var ctx = canvas.getContext("2d");
    if(to === "jpg"){ ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.drawImage(loaded.img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(loaded.url);
    return canvasToBlob(canvas, convMime(to), 0.92);
  });
}
function encodeWav(audioBuffer){
  var channels = Math.min(2, audioBuffer.numberOfChannels);
  var rate = audioBuffer.sampleRate;
  var length = audioBuffer.length * channels * 2 + 44;
  var buffer = new ArrayBuffer(length);
  var view = new DataView(buffer);
  function writeStr(offset, str){
    for(var i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  }
  writeStr(0, "RIFF"); view.setUint32(4, length - 8, true); writeStr(8, "WAVE");
  writeStr(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, channels, true); view.setUint32(24, rate, true);
  view.setUint32(28, rate * channels * 2, true); view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true); writeStr(36, "data"); view.setUint32(40, length - 44, true);
  var channelData = [];
  for(var c = 0; c < channels; c++) channelData.push(audioBuffer.getChannelData(c));
  var offset = 44;
  for(var i = 0; i < audioBuffer.length; i++){
    for(var ch = 0; ch < channels; ch++){
      var sample = Math.max(-1, Math.min(1, channelData[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
      offset += 2;
    }
  }
  return new Blob([buffer], { type:"audio/wav" });
}
function convertAudioToWav(file){
  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  if(!AudioCtx) return Promise.reject(new Error("audio"));
  return file.arrayBuffer().then(function(buf){
    var ctx = new AudioCtx();
    return ctx.decodeAudioData(buf).then(function(decoded){
      var blob = encodeWav(decoded);
      if(ctx.close) ctx.close();
      return blob;
    });
  });
}
function videoPoster(file, to){
  return new Promise(function(resolve, reject){
    var url = URL.createObjectURL(file);
    var video = document.createElement("video");
    video.muted = true; video.playsInline = true; video.preload = "auto";
    var done = false;
    function fail(){ if(!done){ done = true; URL.revokeObjectURL(url); reject(new Error("video")); } }
    video.onerror = fail;
    video.onloadeddata = function(){
      try{ video.currentTime = Math.min(0.5, (video.duration || 1) / 2); }catch(e){}
    };
    video.onseeked = function(){
      if(done) return; done = true;
      var canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvasToBlob(canvas, convMime(to), 0.92).then(resolve, reject);
    };
    setTimeout(fail, 20000);
    video.src = url;
  });
}

/* ---------- التحويل نفسه ---------- */
function extractModel(file, from){
  var title = convBaseName(file.name);
  if(from === "xlsx"){
    return file.arrayBuffer().then(extractXlsx).then(function(sheets){
      return { title:title, sheets:sheets, blocks:sheetsToBlocks(sheets) };
    });
  }
  if(from === "csv" || from === "tsv"){
    return file.arrayBuffer().then(function(ab){
      var text = decodeText(new Uint8Array(ab));
      var firstLine = text.split(/\r?\n/)[0] || "";
      var delim = from === "tsv" ? "\t" :
        (firstLine.split(";").length > firstLine.split(",").length ? ";" : ",");
      var rows = parseCsv(text, delim);
      var sheets = [{ name:title.slice(0, 28) || "Sheet", rows:rows }];
      return { title:title, sheets:sheets, blocks:sheetsToBlocks(sheets) };
    });
  }
  if(from === "json"){
    return file.arrayBuffer().then(function(ab){
      var data = JSON.parse(decodeText(new Uint8Array(ab)));
      var rows = objectsToRows(data);
      var sheets = [{ name:title.slice(0, 28) || "Sheet", rows:rows }];
      return { title:title, data:data, sheets:sheets,
               blocks:[{ type:"p", text:JSON.stringify(data, null, 2) }] };
    });
  }
  if(from === "xml"){
    return file.arrayBuffer().then(function(ab){
      var text = decodeText(new Uint8Array(ab));
      var doc = parseXml(text);
      var root = doc.documentElement;
      var data = {};
      if(root) data[root.localName] = xmlToObject(root);
      var rows = objectsToRows(data);
      return { title:title, data:data, sheets:[{ name:title.slice(0, 28) || "Sheet", rows:rows }],
               blocks:textToBlocks(text) };
    });
  }
  if(from === "docx" || from === "pptx" || from === "epub" || from === "pdf"){
    return file.arrayBuffer().then(function(buf){
      var job = from === "docx" ? extractDocx(buf)
        : from === "pptx" ? extractPptx(buf)
        : from === "epub" ? extractEpub(buf)
        : extractPdfBlocks(buf);
      return job.then(function(blocks){ return { title:title, blocks:blocks }; });
    });
  }
  if(from === "html"){
    return file.arrayBuffer().then(function(ab){
      var blocks = htmlToBlocks(decodeText(new Uint8Array(ab)));
      return { title:title, blocks:blocks };
    });
  }
  if(from === "md"){
    return file.arrayBuffer().then(function(ab){
      var blocks = htmlToBlocks(mdHtml(decodeText(new Uint8Array(ab))));
      return { title:title, blocks:blocks };
    });
  }
  if(from === "rtf"){
    return file.arrayBuffer().then(function(ab){
      var blocks = textToBlocks(rtfToText(decodeText(new Uint8Array(ab))));
      return { title:title, blocks:blocks };
    });
  }
  if(from === "txt"){
    return file.arrayBuffer().then(function(ab){
      var blocks = textToBlocks(decodeText(new Uint8Array(ab)));
      return { title:title, blocks:blocks };
    });
  }
  return Promise.reject(new Error("unsupported-input"));
}
function modelSheets(model){
  return model.sheets || blocksToSheets(model.blocks || [], model.title);
}
function convertFile(file, from, to){
  from = convNormExt(from); to = convNormExt(to);
  var title = convBaseName(file.name);
  if(to === "zip"){
    return file.arrayBuffer().then(function(ab){
      return zipStore([{ name:file.name, data:new Uint8Array(ab) }]);
    });
  }
  var cat = convCategory(from);
  if(cat === "image"){
    if(["png","jpg","webp"].indexOf(to) >= 0) return convertImage(file, to);
    return blobToDataUrl(file).then(function(dataUrl){
      var blocks = [{ type:"img", dataUrl:dataUrl }];
      if(to === "pdf") return writePdf(blocks, "");
      if(to === "docx") return writeDocx(blocks, title);
      if(to === "html") return new Blob([htmlDocument(title, blocks)], { type:"text/html" });
      if(to === "svg"){
        return imageSize(dataUrl).then(function(size){
          var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size.w + '" height="' + size.h +
            '" viewBox="0 0 ' + size.w + " " + size.h + '"><image width="' + size.w + '" height="' + size.h +
            '" href="' + dataUrl + '"/></svg>';
          return new Blob([svg], { type:"image/svg+xml" });
        });
      }
      throw new Error("unsupported-output");
    });
  }
  if(cat === "audio"){
    if(to === "wav") return convertAudioToWav(file);
    return Promise.reject(new Error("unsupported-output"));
  }
  if(cat === "video"){
    if(to === "jpg" || to === "png") return videoPoster(file, to);
    if(to === "wav") return convertAudioToWav(file);
    return Promise.reject(new Error("unsupported-output"));
  }
  if(cat === "zip"){
    return file.arrayBuffer().then(function(buf){
      var entries = readZipEntries(buf).filter(function(e){ return !/\/$/.test(e.name); });
      var rows = [["File", "Size"]].concat(entries.map(function(e){ return [e.name, fmtSize(e.size)]; }));
      var blocks = [{ type:"h", level:1, text:title }, { type:"table", rows:rows }];
      if(to === "txt") return new Blob([blocksToText(blocks)], { type:"text/plain" });
      if(to === "html") return new Blob([htmlDocument(title, blocks)], { type:"text/html" });
      throw new Error("unsupported-output");
    });
  }
  return extractModel(file, from).then(function(model){
    var blocks = model.blocks || [];
    switch(to){
      case "txt": return new Blob([blocksToText(blocks)], { type:"text/plain" });
      case "md": return new Blob([blocksToMd(blocks)], { type:"text/markdown" });
      case "html": return new Blob([htmlDocument(title, blocks)], { type:"text/html" });
      case "rtf": return new Blob([writeRtf(blocks)], { type:"application/rtf" });
      case "docx": return writeDocx(blocks, title);
      case "pdf": return writePdf(blocks, title);
      case "epub": return writeEpub(blocks, title);
      case "pptx": return writePptx(blocksToSlides(blocks, title), title);
      case "xlsx": return writeXlsx(modelSheets(model));
      case "csv": return new Blob(["\ufeff" + rowsToCsv(modelSheets(model)[0].rows, ",")], { type:"text/csv" });
      case "tsv": return new Blob([rowsToCsv(modelSheets(model)[0].rows, "\t")], { type:"text/tab-separated-values" });
      case "json": {
        var data = model.data !== undefined ? model.data
          : (model.sheets ? rowsToObjects(model.sheets[0].rows)
             : blocks.map(function(b){ return b.text || ""; }).filter(Boolean));
        return new Blob([JSON.stringify(data, null, 2)], { type:"application/json" });
      }
      case "xml": {
        var rows = modelSheets(model)[0].rows;
        var objects = rowsToObjects(rows);
        var xml = '<?xml version="1.0" encoding="UTF-8"?>\n<rows>\n' + objects.map(function(o){
          return "  <row>" + Object.keys(o).map(function(k){
            var tag = k.replace(/[^\w.-]/g, "_") || "col";
            return "<" + tag + ">" + esc(o[k]) + "</" + tag + ">";
          }).join("") + "</row>";
        }).join("\n") + "\n</rows>";
        return new Blob([xml], { type:"application/xml" });
      }
      default: throw new Error("unsupported-output");
    }
  });
}
window.__abmConvert = { convertFile:convertFile, outputsFor:convOutputsFor, category:convCategory };

/* ---------- واجهة التحويل ---------- */
var convFile = null, convResultUrl = null;
function convFillSelect(sel, values, selected){
  sel.innerHTML = "";
  values.forEach(function(v){
    var opt = document.createElement("option");
    opt.value = v; opt.textContent = v.toUpperCase();
    sel.appendChild(opt);
  });
  if(values.indexOf(selected) >= 0) sel.value = selected;
}
function convRefreshOutputs(){
  var from = $("convFrom").value;
  var outputs = convOutputsFor(from);
  var previous = $("convTo").value;
  convFillSelect($("convTo"), outputs, outputs.indexOf(previous) >= 0 ? previous : outputs[0]);
  $("convBtn").disabled = !convFile || !outputs.length;
}
function convSetFile(file){
  convFile = file;
  var nameEl = $("convFileName");
  nameEl.textContent = "📄 " + file.name + " · " + fmtSize(file.size);
  nameEl.classList.remove("hidden");
  var ext = convNormExt(extOf(file.name));
  var fromSel = $("convFrom");
  if(CONV_INPUTS.indexOf(ext) < 0 && ext){
    convFillSelect(fromSel, CONV_INPUTS.concat([ext]), ext);
  } else {
    convFillSelect(fromSel, CONV_INPUTS, ext || "txt");
  }
  $("convStatus").textContent = "";
  $("convDownload").classList.add("hidden");
  convRefreshOutputs();
}
function initConverter(){
  if(!$("convFrom")) return;
  convFillSelect($("convFrom"), CONV_INPUTS, "pdf");
  convRefreshOutputs();
  $("convPickBtn").addEventListener("click", function(){ $("convFileInput").click(); });
  $("convFileInput").addEventListener("change", function(e){
    var f = e.target.files[0];
    e.target.value = "";
    if(f) convSetFile(f);
  });
  $("convFrom").addEventListener("change", convRefreshOutputs);
  $("convTo").addEventListener("change", function(){
    $("convDownload").classList.add("hidden");
    $("convStatus").textContent = "";
  });
  $("convBtn").addEventListener("click", function(){
    if(!convFile) return;
    var from = $("convFrom").value, to = $("convTo").value;
    var btn = $("convBtn"), status = $("convStatus"), link = $("convDownload");
    btn.disabled = true;
    link.classList.add("hidden");
    status.textContent = t("converting", { from:from.toUpperCase(), to:to.toUpperCase() });
    convertFile(convFile, from, to).then(function(blob){
      if(convResultUrl) URL.revokeObjectURL(convResultUrl);
      convResultUrl = URL.createObjectURL(blob);
      var outName = convBaseName(convFile.name) + "." + to;
      link.href = convResultUrl;
      link.download = outName;
      link.textContent = t("convDownload") + " (" + outName + " · " + fmtSize(blob.size) + ")";
      link.classList.remove("hidden");
      status.textContent = t("converted");
      btn.disabled = false;
    }).catch(function(err){
      status.textContent = err && err.message === "pdf-no-text" ? t("convPdfNoText") : t("convFail");
      btn.disabled = false;
    });
  });
}
initConverter();

/* بعد رفع الملف: اختيار فتحه أو تحويله */
var pendingFile = null;
function showFileChoice(file){
  pendingFile = file;
  $("choiceFileName").textContent = "📄 " + file.name + " · " + fmtSize(file.size);
  $("fileChoice").classList.remove("hidden");
}
$("choiceOpenBtn").addEventListener("click", function(){
  if(!pendingFile) return;
  var file = pendingFile; pendingFile = null;
  $("fileChoice").classList.add("hidden");
  savedScroll = 0;
  openFile(file, true);
});
$("choiceConvertBtn").addEventListener("click", function(){
  if(!pendingFile) return;
  var file = pendingFile; pendingFile = null;
  $("fileChoice").classList.add("hidden");
  convSetFile(file);
});
$("choiceCancelBtn").addEventListener("click", function(){
  pendingFile = null;
  $("fileChoice").classList.add("hidden");
});


/* ================= الأحداث ================= */
var langSel=$("langSelect"); if(langSel) langSel.addEventListener("change",function(){ applyLanguage(langSel.value,true); });
$("pickFileBtn").addEventListener("click", function(){ $("fileInput").click(); });
$("rateBtn").addEventListener("click", function(){
  if(ABM_PLAY_PACKAGE){
    window.open("https://play.google.com/store/apps/details?id=" +
      encodeURIComponent(ABM_PLAY_PACKAGE), "_blank", "noopener");
    return;
  }
  var hint = $("rateHint");
  hint.textContent = t("rateSoon");
  hint.classList.remove("hidden");
});
$("changeBtn").addEventListener("click", function(){ setStatus(""); showStart(); });
$("backBtn").addEventListener("click", function(){
  startEl.classList.add("hidden");
  toolbar.classList.remove("hidden");
  viewerWrap.classList.remove("hidden");
});
$("fileInput").addEventListener("change", function(e){
  var f = e.target.files[0];
  e.target.value = "";
  if(f){ showFileChoice(f); }
});
$("clearBtn").addEventListener("click", function(){
  var btn = $("clearBtn");
  if(!clearArmed){
    clearArmed = true;
    btn.textContent = t("clearConfirm");
    clearTimer = setTimeout(function(){ clearArmed = false; btn.textContent = t("clear"); }, 3500);
    return;
  }
  clearTimeout(clearTimer); clearArmed = false; btn.textContent = t("clear");
  Promise.all([idbDel("last"), idbDel("meta"), idbDel("recent")]).then(function(){
    recentFiles = []; renderRecent();
    btn.classList.add("hidden");
    savedScroll = 0;
    setStatus(t("cleared"));
  }).catch(function(){ setStatus(t("clearFail")); });
});
$("searchBtn").addEventListener("click", function(){ doSearch(false); });
$("nextHitBtn").addEventListener("click", function(){ doSearch(false); });
$("prevHitBtn").addEventListener("click", function(){ doSearch(true); });
$("searchInput").addEventListener("keydown", function(e){ if(e.key === "Enter") doSearch(false); });
$("searchInput").addEventListener("input", function(){ lastQuery = ""; });
$("fontPlusBtn").addEventListener("click", function(){
  fontScale = Math.min(2.2, Math.round((fontScale + 0.1) * 10) / 10); applyFont(); saveMeta();
});
$("fontMinusBtn").addEventListener("click", function(){
  fontScale = Math.max(0.6, Math.round((fontScale - 0.1) * 10) / 10); applyFont(); saveMeta();
});
$("topBtn").addEventListener("click", function(){ scrollToPos(0); saveMeta(); });
$("bottomBtn").addEventListener("click", function(){ scrollToEnd(); saveMeta(); });

document.addEventListener("dragover", function(e){ e.preventDefault(); });
document.addEventListener("drop", function(e){
  e.preventDefault();
  var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if(f){ savedScroll = 0; openFile(f, true); }
});

/* ================= شاشة البداية + Open with ================= */
(function splash(){
  var sp = $("splash");
  if(!sp) return;
  var done = false;
  function hide(){
    if(done) return; done = true;
    sp.classList.add("gone");
    setTimeout(function(){ sp.classList.add("hidden"); }, 600);
  }
  sp.addEventListener("click", hide);
  sp.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " ") hide(); });
  setTimeout(hide, 2600);
})();
/* لما تختار ABM من «Open with / فتح باستخدام» بعد تثبيته، الملف يوصل هنا ويتفتح على طول */
if("launchQueue" in window && window.launchQueue && window.launchQueue.setConsumer){
  window.launchQueue.setConsumer(function(params){
    if(!params || !params.files || !params.files.length) return;
    var handle = params.files[0];
    if(handle && handle.getFile){
      handle.getFile().then(function(f){
        var sp = $("splash");
        if(sp){ sp.classList.add("gone","hidden"); }
        savedScroll = 0;
        openFile(f, true);
      }).catch(function(){ setStatus(t("chosenFail")); });
    }
  });
}

/* ================= البداية: افتح آخر ملف لوحده ================= */
(function init(){
  Promise.all([idbGet("meta").catch(function(){ return null; }),
               idbGet("last").catch(function(){ return null; }),
               idbGet("recent").catch(function(){ return null; })])
  .then(function(res){
    var meta = res[0], last = res[1];
    recentFiles = normalizeRecent(res[2]);
    if(!recentFiles.length && last && last.kind === "file" && last.file){
      recentFiles = [recentItem(last.file, Date.now())];
      persistRecent(recentFiles).catch(function(){});
    }
    renderRecent();
    if(recentFiles.length) $("clearBtn").classList.remove("hidden");
    if(meta){
      if(meta.fontScale) fontScale = meta.fontScale;
      if(meta.scroll) savedScroll = meta.scroll;
    }
    if(last && last.kind === "file" && last.file){
      $("clearBtn").classList.remove("hidden");
      openFile(last.file, false);
    }
  }).catch(function(){ /* أول مرة: شاشة الاختيار */ });
})();

/* ===== تثبيت PWA + تحديث تلقائي ===== */
(function(){
  var deferred=null, btn=document.getElementById('installBtn'), hint=document.getElementById('installHint');
  function standalone(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone;}
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
    // Auto-update like OWNWRLD: always check for a new version, and reload
    // once when it takes control — no need to uninstall/reinstall.
    var hadController=!!navigator.serviceWorker.controller, reloaded=false;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(hadController && !reloaded){ reloaded=true; location.reload(); }
    });
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(reg){
      reg.update().catch(function(){});
      document.addEventListener('visibilitychange',function(){
        if(document.visibilityState==='visible') reg.update().catch(function(){});
      });
    }).catch(function(){});
  }
  if(standalone()){ btn.classList.add('hidden'); return; }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault(); deferred=e; btn.classList.remove('hidden'); hint.classList.add('hidden');
  });
  btn.addEventListener('click',function(){
    if(!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function(c){
      if(c.outcome==='accepted'){ btn.classList.add('hidden'); }
      deferred=null;
    });
  });
  window.addEventListener('appinstalled',function(){ btn.classList.add('hidden'); deferred=null; });
  // Fallback hint when opened from a local file (install needs https hosting)
  if(location.protocol==='file:'){
    hint.textContent=(window.__abmT?window.__abmT('installHint'):'');
    hint.classList.remove('hidden');
  }
})();
