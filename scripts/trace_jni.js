const sym = Module.findExportByName(
    "libart.so",
    "_ZN3art3JNI15RegisterNativesEP7_JNIEnvP7_jclassPK15JNINativeMethodi"
);

if (sym) {
    Interceptor.attach(sym, {
        onEnter(args) {
            console.log("RegisterNatives called");
        }
    });
}