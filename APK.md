# APK — سنتر النياد

خطوات إنتاج ملف APK حقيقي (تطبيق أندرويد مثبّت، مش اختصار على الشاشة).

## الطريقة الأسهل: GitHub Actions (من غير أي برامج على جهازك)

1. اربط المشروع بـ GitHub من زر GitHub في Lovable.
2. من صفحة الريبو: **Actions → Build Android APK → Run workflow**.
3. بعد ما يخلص، نزّل الملف من **Artifacts → alnayad-center-apk**.
4. انقل `app-debug.apk` للموبايل وثبّته (فعّل "تثبيت من مصادر غير معروفة").

## الطريقة المحلية (على جهازك)

```bash
bun install
bun run build:app        # يبني نسخة تعمل أوفلاين في dist/client
bunx cap add android     # أول مرة فقط
bunx cap sync android
cd android && ./gradlew assembleDebug
# الناتج: android/app/build/outputs/apk/debug/app-debug.apk
```

للنسخة النهائية للنشر: `./gradlew assembleRelease` مع مفتاح توقيع (keystore).

## ملاحظات

- بيانات الطلاب والحضور والدفعات كلها محفوظة على الجهاز، فالتطبيق يشتغل بدون إنترنت.
- النسخ الاحتياطي على "سيرفر السنتر" (Drive) يحتاج إنترنت.
- اسم التطبيق: سنتر النياد — المعرّف: `com.alnayad.center` (يتغيّر من `capacitor.config.ts`).
