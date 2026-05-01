Process.enumerateModules().forEach(m => {
    console.log(
        m.name,
        m.base,
        m.size
    );
});