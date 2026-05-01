let stalking = false;

Interceptor.attach(Module.findExportByName(null, "open"), {
    onEnter(args) {
        if (stalking) return;

        stalking = true;

        Stalker.follow(
            Process.getCurrentThreadId(),
            {
                events: {
                    call: true
                },
                onReceive(events) {
                    console.log("trace event");
                }
            }
        );
    }
});