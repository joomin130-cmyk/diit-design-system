export function cx(...classes) {
    let result = "";
    for (const c of classes) {
        if (!c)
            continue;
        result = result ? `${result} ${c}` : String(c);
    }
    return result;
}
